/*
 * PDF Unlocker
 *
 * UI/controller layer for the PDF unlocking tool.
 *
 * Responsibilities:
 * - Create and manage UI components
 * - Track the selected PDF
 * - Validate user input
 * - Call the core PDF unlocking logic
 * - Provide status feedback
 * - Trigger the unlocked PDF download
 *
 * PDF processing itself lives in:
 *
 * ./core/unlock.js
 */


import { createFilePicker }
    from "../../components/file-picker/index.js";

import { createInput }
    from "../../components/input/index.js";

import { createButton }
    from "../../components/button/index.js";

import { createStatus }
    from "../../components/status/index.js";

import { unlockPdf }
    from "./core/unlock.js";


/*
 * Initialize the PDF Unlocker UI.
 */
export function initPdfUnlocker() {

    /*
     * Locate UI containers.
     */

    const fileContainer =
        document.getElementById(
            "pdf-file-container"
        );

    const passwordContainer =
        document.getElementById(
            "pdf-password-container"
        );

    const filenameContainer =
        document.getElementById(
            "pdf-filename-container"
        );

    const buttonContainer =
        document.getElementById(
            "pdf-button-container"
        );

    const statusContainer =
        document.getElementById(
            "pdf-status-container"
        );

    const passwordField =
        document.getElementById(
            "pdf-password-field"
        );

    const filenameField =
        document.getElementById(
            "pdf-filename-field"
        );

    const backButton =
        document.getElementById(
            "pdf-unlocker-back"
        );


    /*
     * Track the currently selected PDF.
     *
     * The File Picker gives us the File object through
     * its onChange callback.
     */
    let selectedFile = null;


    /*
     * Initial UI state.
     *
     * Password and filename fields remain hidden until
     * a PDF has been selected.
     */

    passwordField.hidden = true;
    filenameField.hidden = true;


    /*
     * Status component.
     */

    const status = createStatus({
        message: "Waiting for PDF"
    });

    statusContainer.appendChild(
        status.element
    );


    /*
     * Password input.
     */

    const passwordInput = createInput({
        type: "password",
        placeholder: "Enter PDF password",
        id: "pdf-password",
        autocomplete: "off"
    });

    passwordContainer.appendChild(
        passwordInput
    );


    /*
     * Filename input.
     */

    const filenameInput = createInput({
        type: "text",
        placeholder: "Output filename",
        id: "pdf-filename"
    });

    filenameContainer.appendChild(
        filenameInput
    );


    /*
     * File picker.
     */

    const filePicker = createFilePicker({

        accept: ".pdf,application/pdf",

        onChange: (file) => {

            /*
             * File was cleared.
             */
            if (!file) {

                selectedFile = null;

                passwordField.hidden = true;
                filenameField.hidden = true;

                status.setMessage(
                    "Waiting for PDF",
                    "default"
                );

                return;
            }


            /*
             * Store the selected File object.
             */
            selectedFile = file;


            /*
             * Generate the default output filename.
             *
             * Example:
             *
             * document.pdf
             *       ↓
             * document-unlocked.pdf
             */
            const originalName =
                file.name;

            const extensionIndex =
                originalName
                    .toLowerCase()
                    .lastIndexOf(".pdf");

            const baseName =
                extensionIndex !== -1
                    ? originalName.slice(
                        0,
                        extensionIndex
                    )
                    : originalName;

            filenameInput.value =
                `${baseName}-unlocked.pdf`;


            /*
             * Show fields that are only relevant
             * after a PDF has been selected.
             */
            passwordField.hidden = false;
            filenameField.hidden = false;


            status.setMessage(
                `${file.name} selected`,
                "default"
            );
        }
    });

    fileContainer.appendChild(
        filePicker
    );


    /*
     * Unlock button.
     */

    const unlockButton = createButton({

        text: "Unlock PDF",

        variant: "primary",

        onClick: async () => {

            /*
             * Make sure a PDF has been selected.
             */
            if (!selectedFile) {

                status.setMessage(
                    "Please select a PDF.",
                    "error"
                );

                return;
            }


            /*
             * Read the password.
             */
            const password =
                passwordInput.value;


            /*
             * Password is required.
             */
            if (!password) {

                status.setMessage(
                    "Please enter the PDF password.",
                    "error"
                );

                passwordInput.focus();

                return;
            }


            /*
             * Read and validate the output filename.
             */
            let outputFilename =
                filenameInput.value.trim();


            if (!outputFilename) {

                status.setMessage(
                    "Please enter an output filename.",
                    "error"
                );

                filenameInput.focus();

                return;
            }


            /*
             * Ensure the output has a .pdf extension.
             */
            if (
                !outputFilename
                    .toLowerCase()
                    .endsWith(".pdf")
            ) {
                outputFilename += ".pdf";
            }


            /*
             * Disable the button while QPDF is processing.
             *
             * This prevents multiple simultaneous
             * unlock operations.
             */
            unlockButton.disabled = true;


            status.setMessage(
                "Unlocking PDF...",
                "default"
            );


            try {

                /*
                 * Perform the actual PDF decryption.
                 */
                const unlockedPdf =
                    await unlockPdf(
                        selectedFile,
                        password
                    );


                /*
                 * Create a temporary browser URL
                 * for the unlocked PDF.
                 */
                const downloadUrl =
                    URL.createObjectURL(
                        unlockedPdf
                    );


                /*
                 * Create a temporary download link.
                 */
                const downloadLink =
                    document.createElement("a");

                downloadLink.href =
                    downloadUrl;

                downloadLink.download =
                    outputFilename;


                /*
                 * Trigger the browser's download.
                 */
                document.body.appendChild(
                    downloadLink
                );

                downloadLink.click();

                downloadLink.remove();


                /*
                 * Release the temporary object URL.
                 */
                URL.revokeObjectURL(
                    downloadUrl
                );


                /*
                 * Report success.
                 */
                status.setMessage(
                    `${outputFilename} ready`,
                    "success"
                );

            } catch (error) {

                /*
                 * Log the technical error for development.
                 */
                console.error(
                    "PDF unlock failed:",
                    error
                );


                /*
                 * Show a user-friendly message.
                 *
                 * We don't expose internal QPDF/WASM
                 * implementation details to the user.
                 */
                status.setMessage(
                    "Unable to unlock PDF. Check the password and try again.",
                    "error"
                );

            } finally {

                /*
                 * Always re-enable the button.
                 */
                unlockButton.disabled = false;
            }
        }
    });

    buttonContainer.appendChild(
        unlockButton
    );


    /*
     * Back button.
     */

    backButton.addEventListener(
        "click",
        () => {

            const toolView =
                document.getElementById(
                    "pdf-unlocker-view"
                );

            const homeView =
                document.getElementById(
                    "home-view"
                );


            /*
             * Remove the dynamically loaded tool.
             */
            toolView?.remove();


            /*
             * Restore the home page.
             */
            if (homeView) {
                homeView.hidden = false;
            }
        }
    );
}