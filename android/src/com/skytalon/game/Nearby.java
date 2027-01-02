package com.skytalon.game;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.DhcpInfo;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.wifi.WifiManager;
import android.webkit.JavascriptInterface;

import java.io.IOException;
import java.net.DatagramSocket;
import java.net.Socket;
import java.util.ArrayList;
import java.util.List;

/** What the game can ask the phone for when playing with someone nearby. Called from JavaScript as window.Nearby. */
public final class Nearby implements Hub.Net {
    private final ConnectivityManager networks;
    private final WifiManager wifi;
    private final Hub hub = new Hub(this);
    private WifiManager.MulticastLock lock;

    Nearby(Context app) {
        networks = (ConnectivityManager) app.getSystemService(Context.CONNECTIVITY_SERVICE);
        wifi = (WifiManager) app.getSystemService(Context.WIFI_SERVICE);
    }

    // phones filter broadcasts to save power unless an app says it needs them
    private synchronized void listen(boolean on) {
        try {
            if (on && lock == null && wifi != null) { lock = wifi.createMulticastLock("pullinggs"); lock.setReferenceCounted(false); lock.acquire(); }
            else if (!on && lock != null) { lock.release(); lock = null; }
        } catch (RuntimeException ignored) { lock = null; }
    }

    @JavascriptInterface public int host(String name) { listen(true); return hub.start(name); }
    @JavascriptInterface public void find() { listen(true); hub.find(); }
    @JavascriptInterface public void stopFinding() { hub.stopFinding(); if (!hub.hosting()) listen(false); } // listening costs battery
    @JavascriptInterface public String parties() { return hub.parties(); }
    @JavascriptInterface public String addresses() { return hub.addresses(); }
    @JavascriptInterface public int bridge(String address, int port) { return hub.bridge(address, port); }
    @JavascriptInterface public void stop() { hub.stopFinding(); hub.stop(); listen(false); }

    // ---- Hub.Net: use the Wi-Fi even when the phone prefers mobile data because that Wi-Fi has no internet
    private Network wifiNetwork() {
        try { for (Network n : networks.getAllNetworks()) { NetworkCapabilities c = networks.getNetworkCapabilities(n); if (c != null && c.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)) return n; } } catch (RuntimeException ignored) { }
        return null;
    }
    @Override public void bind(DatagramSocket s) { Network n = wifiNetwork(); if (n != null) try { n.bindSocket(s); } catch (IOException ignored) { } }
    @Override public Socket socket(int attempt) throws IOException {
        Network n = wifiNetwork();
        if (attempt == 0 && n != null) return n.getSocketFactory().createSocket();
        return attempt == 0 || attempt == 1 && n != null ? new Socket() : null; // also plain: this phone may be the hotspot itself
    }
    @SuppressWarnings("deprecation")
    @Override public List<String> extraTargets() {
        List<String> l = new ArrayList<>(); // the phone whose hotspot we are on
        try { DhcpInfo d = wifi == null ? null : wifi.getDhcpInfo(); if (d != null && d.gateway != 0) l.add((d.gateway & 255) + "." + (d.gateway >> 8 & 255) + "." + (d.gateway >> 16 & 255) + "." + (d.gateway >> 24 & 255)); } catch (RuntimeException ignored) { }
        return l;
    }
}
