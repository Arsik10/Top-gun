import com.skytalon.game.Hub;
import java.net.DatagramSocket; import java.net.Socket; import java.util.*;

/** Runs the phone's hub on a PC: host NAME | find | bridge ADDRESS PORT. Ends when its input closes. */
public class HubTest {
    public static void main(String[] a) throws Exception {
        Hub h = new Hub(new Hub.Net() { public void bind(DatagramSocket s) { } public Socket socket(int i) { return i == 0 ? new Socket() : null; } public List<String> extraTargets() { return Arrays.asList("127.0.0.1"); } });
        if (a[0].equals("host")) { System.out.println("port " + h.start(a[1]) + " addresses " + h.addresses() + " hosting " + h.hosting()); while (System.in.read() >= 0) { } h.stop(); boolean on = h.hosting(); System.out.println("stopped, again on port " + h.start("x") + " hosting " + on); h.stop(); }
        else if (a[0].equals("find")) { h.find(); for (int i = 0; i < 10; i++) { Thread.sleep(300); if (h.parties().length() > 2) break; } System.out.println(h.parties()); h.stopFinding(); }
        else { System.out.println("port " + h.bridge(a[1], Integer.parseInt(a[2]))); while (System.in.read() >= 0) { } }
    }
}
