package com.pegasso.paleoarchivo;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;

import com.getcapacitor.BridgeActivity;

/**
 * La app lleva la web dentro, pero las fotos vienen de internet y aquí no hay service worker que las
 * guarde. El WebView sí las deja en su caché HTTP al verlas; sin conexión, por defecto, no la usa
 * (intenta la red y falla). Mientras no hay conexión, se le pide que cargue de la caché lo que tenga,
 * aunque esté caducado: así se ven sin conexión las fotos que ya se vieron. Con conexión, lo normal.
 */
public class MainActivity extends BridgeActivity {
    private ConnectivityManager connectivity;
    private ConnectivityManager.NetworkCallback callback;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        connectivity = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
        if (connectivity == null) return;
        applyCacheMode();
        callback = new ConnectivityManager.NetworkCallback() {
            @Override public void onAvailable(Network network) { applyCacheMode(); }
            @Override public void onLost(Network network) { applyCacheMode(); }
            @Override public void onCapabilitiesChanged(Network network, NetworkCapabilities caps) { applyCacheMode(); }
        };
        connectivity.registerDefaultNetworkCallback(callback);
    }

    @Override
    public void onDestroy() {
        if (connectivity != null && callback != null) {
            try { connectivity.unregisterNetworkCallback(callback); } catch (IllegalArgumentException ignored) { }
        }
        super.onDestroy();
    }

    private boolean isOnline() {
        Network network = connectivity.getActiveNetwork();
        if (network == null) return false;
        NetworkCapabilities caps = connectivity.getNetworkCapabilities(network);
        return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
    }

    private void applyCacheMode() {
        runOnUiThread(() -> {
            if (bridge == null) return;
            WebView webView = bridge.getWebView();
            if (webView == null) return;
            webView.getSettings().setCacheMode(isOnline() ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);
        });
    }
}
