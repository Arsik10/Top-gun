package com.skytalon.game;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.SocketTimeoutException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Nearby play without internet. One phone runs a tiny WebSocket relay for two devices; the other one finds it by asking around
 * the local network. Plain Java without Android classes, so that it can be tested on a PC (tools/check/hub).
 */
public final class Hub {
    public static final int PORT = 47800, ASK_PORT = 47801;
    private static final String ASK = "PGS1?", HERE = "PGS1!";
    private static final int MAX = 65536, FULL = 4003; // closing code, known to link.js

    /** Chooses the network for a connection: a phone may prefer mobile data while the friend is on the Wi-Fi. */
    public interface Net {
        void bind(DatagramSocket s);
        Socket socket(int attempt) throws IOException; // null: no more ways to try
        List<String> extraTargets(); // for example the phone whose hotspot we use
    }

    private final Net net;
    private final String id = Long.toHexString(new SecureRandom().nextLong());
    private volatile String name = "";
    private volatile ServerSocket server;
    private volatile DatagramSocket answers;
    private volatile boolean finding;
    private final List<Client> clients = new ArrayList<>();
    private final Map<String, String[]> found = new LinkedHashMap<>(); // id -> name, address, port, time

    public Hub(Net net) { this.net = net; }

    private static void thread(String n, Runnable r) { Thread t = new Thread(r, "hub-" + n); t.setDaemon(true); t.start(); }
    private static void shut(java.io.Closeable c) { if (c != null) try { c.close(); } catch (IOException ignored) { } }
    static String clean(String s) { StringBuilder b = new StringBuilder(); for (char c : (s == null ? "" : s).toCharArray()) if (c >= ' ' && c != '\t' && c != '"' && c != '\\' && c != '<' && c != '>' && b.length() < 16) b.append(c); return b.toString().trim(); }

    // ------------------------------------------------------------------ the relay
    /** Opens the relay and answers devices that look for one. Returns the port, 0 if it could not be opened. */
    public synchronized int start(String partyName) {
        name = clean(partyName);
        if (server != null) return server.getLocalPort();
        try {
            final ServerSocket s = new ServerSocket(); s.setReuseAddress(true);
            try { s.bind(new InetSocketAddress(PORT)); } catch (IOException busy) { s.bind(new InetSocketAddress(0)); }
            server = s;
            thread("accept", new Runnable() { @Override public void run() { while (!s.isClosed()) try { final Socket c = s.accept(); thread("client", new Runnable() { @Override public void run() { new Client(c).serve(); } }); } catch (IOException e) { return; } } });
            try { final DatagramSocket u = new DatagramSocket(null); u.setReuseAddress(true); u.bind(new InetSocketAddress(ASK_PORT)); net.bind(u); answers = u; thread("answer", new Runnable() { @Override public void run() { answer(u, s.getLocalPort()); } }); } catch (IOException ignored) { /* found by address only */ }
            return s.getLocalPort();
        } catch (IOException e) { server = null; return 0; }
    }

    public synchronized void stop() {
        shut(server); server = null; if (answers != null) answers.close(); answers = null;
        List<Client> all; synchronized (clients) { all = new ArrayList<>(clients); clients.clear(); } for (Client c : all) shut(c.s);
    }

    private void answer(DatagramSocket u, int port) {
        byte[] b = new byte[256];
        while (!u.isClosed()) try {
            DatagramPacket p = new DatagramPacket(b, b.length); u.receive(p); if (!new String(b, 0, p.getLength(), "UTF-8").equals(ASK)) continue;
            byte[] r = (HERE + "\t" + id + "\t" + port + "\t" + name).getBytes("UTF-8"); u.send(new DatagramPacket(r, r.length, p.getSocketAddress()));
        } catch (IOException e) { if (u.isClosed()) return; }
    }

    private final class Client {
        final Socket s; OutputStream out; volatile long heard = System.nanoTime();
        Client(Socket s) { this.s = s; }

        void serve() {
            try {
                s.setTcpNoDelay(true); s.setSoTimeout(5000); InputStream in = new BufferedInputStream(s.getInputStream(), 16384); out = s.getOutputStream();
                String key = handshake(in); if (key == null) return;
                boolean full = false;
                synchronized (clients) { // a phone that lost its Wi-Fi does not say goodbye: whoever has been silent for some seconds makes room
                    if (clients.size() >= 2) { Client old = clients.get(0); for (Client c : clients) if (c.heard - old.heard < 0) old = c; if (System.nanoTime() - old.heard > 6000000000L) { clients.remove(old); shut(old.s); } else full = true; }
                    if (!full) clients.add(this);
                }
                out.write(("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + key + "\r\n\r\n").getBytes("UTF-8")); out.flush();
                if (full) { frame(0x88, new byte[] {(byte) (FULL >> 8), (byte) FULL}); return; }
                s.setSoTimeout(30000); // both sides talk several times a second; half a minute of silence means gone
                ByteArrayOutputStream parts = new ByteArrayOutputStream();
                for (;;) {
                    int h = in.read(), l = in.read(); if (h < 0 || l < 0) return; heard = System.nanoTime(); long n = l & 127; if (n == 126) n = num(in, 2); else if (n == 127) n = num(in, 8); if ((l & 128) == 0 || n < 0 || n > MAX) return;
                    byte[] mask = full(in, 4), d = full(in, (int) n); for (int i = 0; i < d.length; i++) d[i] ^= mask[i & 3];
                    int op = h & 15;
                    if (op == 8) { frame(0x88, new byte[0]); return; } if (op == 9) { frame(0x8a, d); continue; } if (op == 10) continue;
                    if (op == 0 || (h & 128) == 0) { parts.write(d); if (parts.size() > MAX) return; if ((h & 128) == 0) continue; d = parts.toByteArray(); parts.reset(); }
                    Client other = null; synchronized (clients) { for (Client c : clients) if (c != this) other = c; } if (other != null) try { other.frame(0x82, d); } catch (IOException e) { shut(other.s); }
                }
            } catch (IOException e) { /* gone */ } finally { synchronized (clients) { clients.remove(this); } shut(s); }
        }

        String handshake(InputStream in) throws IOException {
            StringBuilder b = new StringBuilder(); while (b.length() < 8192 && b.indexOf("\r\n\r\n") < 0) { int c = in.read(); if (c < 0) return null; b.append((char) c); }
            String key = null, origin = null; for (String line : b.toString().split("\r\n")) { int i = line.indexOf(':'); if (i < 0) continue; String k = line.substring(0, i).trim().toLowerCase(Locale.ROOT), v = line.substring(i + 1).trim(); if (k.equals("sec-websocket-key")) key = v; if (k.equals("origin")) origin = v; }
            boolean ours = origin == null || origin.equals("null") || origin.startsWith("file:") || origin.startsWith("http://localhost") || origin.startsWith("http://127.0.0.1"); // the game itself, not some web page
            if (key == null || key.length() > 64 || !ours) { out.write("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n".getBytes("UTF-8")); return null; }
            try { return base64(MessageDigest.getInstance("SHA-1").digest((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").getBytes("UTF-8"))); } catch (java.security.NoSuchAlgorithmException e) { throw new IOException(e); }
        }

        void frame(int head, byte[] d) throws IOException {
            byte[] h = d.length < 126 ? new byte[] {(byte) head, (byte) d.length} : d.length < 65536 ? new byte[] {(byte) head, 126, (byte) (d.length >> 8), (byte) d.length} : new byte[] {(byte) head, 127, 0, 0, 0, 0, (byte) (d.length >> 24), (byte) (d.length >> 16), (byte) (d.length >> 8), (byte) d.length};
            byte[] all = new byte[h.length + d.length]; System.arraycopy(h, 0, all, 0, h.length); System.arraycopy(d, 0, all, h.length, d.length); synchronized (this) { out.write(all); out.flush(); }
        }
    }

    private static long num(InputStream in, int n) throws IOException { long v = 0; for (byte b : full(in, n)) v = v << 8 | (b & 255); return v; }
    private static byte[] full(InputStream in, int n) throws IOException { byte[] b = new byte[n]; int p = 0; while (p < n) { int r = in.read(b, p, n - p); if (r < 0) throw new IOException("closed"); p += r; } return b; }
    private static String base64(byte[] d) { // java.util.Base64 needs Android 8
        String a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"; StringBuilder s = new StringBuilder();
        for (int i = 0; i < d.length; i += 3) { int v = (d[i] & 255) << 16 | (i + 1 < d.length ? (d[i + 1] & 255) << 8 : 0) | (i + 2 < d.length ? d[i + 2] & 255 : 0); s.append(a.charAt(v >> 18)).append(a.charAt(v >> 12 & 63)).append(i + 1 < d.length ? a.charAt(v >> 6 & 63) : '=').append(i + 2 < d.length ? a.charAt(v & 63) : '='); }
        return s.toString();
    }

    // ------------------------------------------------------------------ finding one
    public synchronized void find() {
        if (finding) return; finding = true; synchronized (found) { found.clear(); }
        thread("find", new Runnable() { @Override public void run() { while (finding) try { look(); } catch (Exception e) { pause(1000); } } });
    }
    public synchronized void stopFinding() { finding = false; }
    private static void pause(int ms) { try { Thread.sleep(ms); } catch (InterruptedException ignored) { } }

    private void look() throws IOException {
        DatagramSocket u = new DatagramSocket();
        try {
            u.setBroadcast(true); net.bind(u); u.setSoTimeout(250); byte[] ask = ASK.getBytes("UTF-8"), b = new byte[256]; long next = 0, end = System.currentTimeMillis() + 8000; // a fresh socket now and then: the phone may have changed networks
            while (finding && System.currentTimeMillis() < end) {
                if (System.currentTimeMillis() >= next) { next = System.currentTimeMillis() + 1000; for (InetAddress a : targets()) try { u.send(new DatagramPacket(ask, ask.length, a, ASK_PORT)); } catch (IOException ignored) { /* this network does not want it */ } }
                DatagramPacket p = new DatagramPacket(b, b.length); try { u.receive(p); } catch (SocketTimeoutException e) { continue; }
                String[] f = new String(b, 0, p.getLength(), "UTF-8").split("\t", 4); if (f.length < 4 || !f[0].equals(HERE) || f[1].equals(id) || f[1].length() > 20) continue; int port; try { port = Integer.parseInt(f[2]); } catch (NumberFormatException e) { continue; }
                if (port > 0 && port < 65536) synchronized (found) { if (found.size() < 20 || found.containsKey(f[1])) found.put(f[1], new String[] {clean(f[3]), p.getAddress().getHostAddress(), String.valueOf(port), String.valueOf(System.currentTimeMillis())}); }
            }
        } finally { u.close(); }
    }
    private List<InetAddress> targets() throws IOException {
        List<InetAddress> t = new ArrayList<>(); for (InterfaceAddress a : locals()) if (a.getBroadcast() != null) t.add(a.getBroadcast());
        for (String s : net.extraTargets()) t.add(InetAddress.getByName(s)); return t;
    }
    private static List<InterfaceAddress> locals() throws IOException {
        List<InterfaceAddress> l = new ArrayList<>(); for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) { if (!n.isUp() || n.isLoopback() || n.isPointToPoint()) continue; for (InterfaceAddress a : n.getInterfaceAddresses()) if (a.getAddress() instanceof Inet4Address) l.add(a); } return l;
    }

    /** Parties heard of in the last seconds, as JSON. */
    public String parties() {
        StringBuilder s = new StringBuilder("["); long now = System.currentTimeMillis();
        synchronized (found) { for (String[] f : found.values()) if (now - Long.parseLong(f[3]) < 4500) s.append(s.length() > 1 ? "," : "").append("{\"name\":\"").append(f[0]).append("\",\"address\":\"").append(f[1]).append("\",\"port\":").append(f[2]).append('}'); }
        return s.append(']').toString();
    }
    public boolean hosting() { return server != null; }
    /** Addresses under which this device can be reached, for a friend on a PC. Mobile data has no broadcast address, Wi-Fi and hotspot do. */
    public String addresses() {
        StringBuilder s = new StringBuilder("["); try { for (InterfaceAddress a : locals()) if (a.getBroadcast() != null) s.append(s.length() > 1 ? "," : "").append('"').append(a.getAddress().getHostAddress()).append('"'); } catch (IOException ignored) { }
        return s.append(']').toString();
    }

    /** A local door to a relay on another device: whatever connects to the returned port is passed on, over the right network. */
    public int bridge(final String address, final int port) {
        try {
            final ServerSocket door = new ServerSocket(0, 1, InetAddress.getByName("127.0.0.1")); door.setSoTimeout(10000);
            thread("bridge", new Runnable() { @Override public void run() {
                Socket in = null, far = null;
                try {
                    in = door.accept(); in.setTcpNoDelay(true);
                    for (int i = 0; far == null; i++) { Socket s = net.socket(i); if (s == null) break; try { s.connect(new InetSocketAddress(address, port), 3000); s.setTcpNoDelay(true); far = s; } catch (IOException e) { shut(s); } }
                    if (far == null) return; final Socket a = in, b = far; thread("bridge-back", new Runnable() { @Override public void run() { pipe(b, a); } }); pipe(a, b);
                } catch (IOException ignored) { } finally { shut(door); shut(in); shut(far); }
            } });
            return door.getLocalPort();
        } catch (IOException e) { return 0; }
    }
    private static void pipe(Socket from, Socket to) { byte[] b = new byte[16384]; try { InputStream i = from.getInputStream(); OutputStream o = to.getOutputStream(); for (int n; (n = i.read(b)) >= 0; ) { o.write(b, 0, n); o.flush(); } } catch (IOException ignored) { } shut(from); shut(to); }
}
