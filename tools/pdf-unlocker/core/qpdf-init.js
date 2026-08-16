/*
 * QPDF WASM initialization
 *
 * qpdf.js is an Emscripten browser build.
 * It exposes the module factory as the global `Module`
 * rather than as an ES module default export.
 */

let qpdfInstance = null;
let qpdfPromise = null;


export async function getQpdf() {

    if (qpdfInstance) {
        return qpdfInstance;
    }

    if (qpdfPromise) {
        return qpdfPromise;
    }


    qpdfPromise = new Promise(
        (resolve, reject) => {

            /*
             * qpdf.js must be loaded as a classic script
             * because this build exposes `Module` globally.
             */

            const existingScript =
                document.querySelector(
                    'script[data-qpdf-loader]'
                );


            const initialize = () => {

                if (
                    typeof window.Module !==
                    "function"
                ) {
                    reject(
                        new Error(
                            "QPDF module factory was not found."
                        )
                    );

                    return;
                }


                window.Module({
                    locateFile: () =>
                        "./tools/pdf-unlocker/lib/qpdf-0.3.0/dist/qpdf.wasm",

                    noInitialRun: true
                })
                    .then((module) => {

                        qpdfInstance = module;

                        resolve(module);
                    })
                    .catch(reject);
            };


            if (existingScript) {
                initialize();
                return;
            }


            const script =
                document.createElement("script");

            script.src =
                "./tools/pdf-unlocker/lib/qpdf-0.3.0/dist/qpdf.js";

            script.async = true;

            script.dataset.qpdfLoader = "true";


            script.onload =
                initialize;

            script.onerror =
                () => {
                    reject(
                        new Error(
                            "Failed to load qpdf.js."
                        )
                    );
                };


            document.head.appendChild(script);
        }
    );


    return qpdfPromise;
}