const app = document.getElementById("app");
const homeView = document.getElementById("home-view");

const pdfUnlockerButton =
    document.getElementById("pdf-unlocker");

const privacyLink =
    document.getElementById("privacy-link");

const thirdPartyLink =
    document.getElementById("third-party-link");


/*
 * Service Worker
 */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register(
            "./service-worker.js"
        );

    });

}


/*
 * Load a legal page as a dynamic application view.
 */

/*
 * Load a legal page as a dynamic application view.
 */

async function openLegalPage(path) {

    const existingView =
        document.getElementById("legal-view");

    existingView?.remove();


    const response = await fetch(path, {
        redirect: "follow"
    });


    if (!response.ok) {
        throw new Error(
            "Failed to load legal page."
        );
    }


    const html =
        await response.text();


    homeView.hidden = true;


    const view =
        document.createElement("div");

    view.id = "legal-view";

    view.innerHTML = html;


    app.appendChild(view);


    /*
     * Legal page back button
     */

    const backButton =
        view.querySelector("#legal-back");

    backButton?.addEventListener(
        "click",
        () => {

            view.remove();

            homeView.hidden = false;

        }
    );

}


/*
 * Open Privacy page.
 */

function openPrivacy() {

    openLegalPage(
        "./legal/privacy.html"
    ).catch((error) => {

        console.error(
            "Failed to open Privacy page:",
            error
        );

    });

}


/*
 * Open Third-Party Notices page.
 */

function openThirdPartyNotices() {

    openLegalPage(
        "./legal/third-party-notices.html"
    ).catch((error) => {

        console.error(
            "Failed to open Third-Party Notices:",
            error
        );

    });

}


/*
 * PDF Unlocker
 */

async function openPdfUnlocker() {

    const response = await fetch(
        "./tools/pdf-unlocker/index.html",
        {
            redirect: "follow"
        }
    );


    if (!response.ok) {
        throw new Error(
            "Failed to load PDF Unlocker."
        );
    }


    const html =
        await response.text();


    homeView.hidden = true;


    const toolContainer =
        document.createElement("div");

    toolContainer.id =
        "pdf-unlocker-view";

    toolContainer.innerHTML =
        html;


    app.appendChild(
        toolContainer
    );


    loadPdfUnlockerStyles();

    await loadPdfUnlockerScript();

}


/*
 * PDF Unlocker styles
 */

function loadPdfUnlockerStyles() {

    const styles = [

        "./components/button/index.css",
        "./components/card/index.css",

        "./components/file-picker/index.css",
        "./components/input/index.css",
        "./components/status/index.css",

        "./tools/pdf-unlocker/index.css"

    ];


    styles.forEach((path) => {

        // Prevent duplicate stylesheets.
        if (
            document.querySelector(
                `link[href="${path}"]`
            )
        ) {
            return;
        }


        const link =
            document.createElement("link");

        link.rel = "stylesheet";

        link.href = path;


        document.head.appendChild(
            link
        );

    });

}


/*
 * PDF Unlocker JavaScript
 */

async function loadPdfUnlockerScript() {

    const module =
        await import(
            "./tools/pdf-unlocker/index.js"
        );


    module.initPdfUnlocker();

}


/*
 * Event listeners
 */

pdfUnlockerButton.addEventListener(
    "click",
    openPdfUnlocker
);


privacyLink?.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        openPrivacy();

    }
);


thirdPartyLink?.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        openThirdPartyNotices();

    }
);