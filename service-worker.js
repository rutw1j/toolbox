const APP_VERSION = "2026.08.1-beta";
const CACHE_NAME = `basic-tools-${APP_VERSION}`;

/*
 * APP SHELL
 *
 * These are the resources required to render the main application.
 * Keep this list small.
 */
const APP_SHELL = [
    "./",
    "./index.html",
    "./index.css",
    "./index.js",
    "./manifest.webmanifest",
    
    // Icons
    "./assets/icons/icon-192.png",
    "./assets/icons/icon-512.png",
    // "./assets/icons/icon-1024.png",
    // "./assets/icons/icon-96.png",
    "./assets/icons/favicon-32.png",
    "./assets/icons/favicon-48.png",
];


/*
 * OFFLINE ASSETS
 *
 * These resources are downloaded and cached for offline use,
 * but they are NOT required to render the main page.
 *
 * They are loaded/executed only when the corresponding tool
 * is actually opened.
 */
const OFFLINE_ASSETS = [

    // PDF Unlocker
    "./tools/pdf-unlocker/index.html",
    "./tools/pdf-unlocker/index.css",
    "./tools/pdf-unlocker/index.js",

    // PDF Unlocker core
    "./tools/pdf-unlocker/core/qpdf-init.js",
    "./tools/pdf-unlocker/core/unlock.js",

    // Shared components used by the PDF Unlocker
    "./components/button/index.css",
    "./components/button/index.js",

    "./components/card/index.css",
    "./components/card/index.js",

    "./components/file-picker/index.css",
    "./components/file-picker/index.js",

    "./components/input/index.css",
    "./components/input/index.js",

    "./components/status/index.css",
    "./components/status/index.js",

    // QPDF WebAssembly
    "./tools/pdf-unlocker/lib/qpdf-0.3.0/dist/qpdf.js",
    "./tools/pdf-unlocker/lib/qpdf-0.3.0/dist/qpdf.wasm",

    // QPDF licensing / attribution
    "./tools/pdf-unlocker/lib/qpdf-0.3.0/LICENSE.txt",
    "./tools/pdf-unlocker/lib/qpdf-0.3.0/NOTICE.md",

    // qpdf-wasm package license
    "./tools/pdf-unlocker/lib/qpdf-0.3.0/qpdf-wasm-LICENSE.txt",

    // Legal pages
    "./legal/privacy.html",
    "./legal/third-party-notices.html"
];


/*
 * INSTALL
 *
 * Cache both:
 * 1. The application shell
 * 2. All assets required for offline functionality
 */
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(async (cache) => {
                await cache.addAll(APP_SHELL);
                await cache.addAll(OFFLINE_ASSETS);
            })
    );

    self.skipWaiting();
});


/*
 * ACTIVATE
 *
 * Remove old cache versions.
 */
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) =>
                Promise.all(
                    cacheNames
                        .filter((name) => name !== CACHE_NAME)
                        .map((name) => caches.delete(name))
                )
            )
    );

    self.clients.claim();
});


/*
 * FETCH
 *
 * Serve cached resources when available.
 * Otherwise fall back to the network.
 */
self.addEventListener("fetch", (event) => {

    if (event.request.method !== "GET") {
        return;
    }

    /*
     * Navigation requests:
     *
     * Any unknown URL should load the application shell.
     */
    if (
        event.request.mode === "navigate"
    ) {

        event.respondWith(
            caches.match("./")
                .then((cachedResponse) => {

                    return cachedResponse ||
                        fetch("./");

                })
        );

        return;
    }


    /*
     * Normal assets:
     *
     * Serve from cache when available, otherwise
     * request them from the network.
     */
    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {

                return cachedResponse ||
                    fetch(event.request, {
                        redirect: "follow"
                    });

            })
    );

});