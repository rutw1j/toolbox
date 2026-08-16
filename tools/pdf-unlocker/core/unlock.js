/*
 * PDF unlocking logic
 *
 * This module contains the actual PDF processing operation.
 *
 * UI code should not need to know anything about:
 * - QPDF
 * - WASM
 * - virtual filesystems
 * - QPDF command-line arguments
 */

import { getQpdf }
    from "./qpdf-init.js";


/*
 * Unlock a password-protected PDF.
 *
 * @param {File} file
 *     The encrypted PDF selected by the user.
 *
 * @param {string} password
 *     The PDF user password.
 *
 * @returns {Promise<Blob>}
 *     A decrypted PDF Blob.
 */
export async function unlockPdf(
    file,
    password
) {

    /*
     * Lazily initialize QPDF.
     */
    const qpdf =
        await getQpdf();


    const inputPath =
        "/input.pdf";

    const outputPath =
        "/output.pdf";


    /*
     * Convert the browser File into bytes.
     */
    const fileBuffer =
        await file.arrayBuffer();

    const inputData =
        new Uint8Array(fileBuffer);


    /*
     * Write the encrypted PDF into
     * QPDF's virtual filesystem.
     */
    qpdf.FS.writeFile(
        inputPath,
        inputData
    );


    try {

        /*
         * Run QPDF.
         *
         * --password supplies the password.
         * --decrypt removes encryption from the output.
         */
        qpdf.callMain([
            `--password=${password}`,
            "--decrypt",
            inputPath,
            outputPath
        ]);


        /*
         * Read the decrypted PDF from
         * QPDF's virtual filesystem.
         */
        const outputData =
            qpdf.FS.readFile(outputPath);


        /*
         * Convert the result into a browser Blob.
         */
        return new Blob(
            [outputData],
            {
                type: "application/pdf"
            }
        );

    } finally {

        /*
         * Always clean up the virtual filesystem.
         *
         * This prevents files from accumulating if the user
         * performs multiple unlock operations.
         */

        try {
            qpdf.FS.unlink(inputPath);
        } catch {
            // File may already have been removed.
        }

        try {
            qpdf.FS.unlink(outputPath);
        } catch {
            // Output may not have been created after an error.
        }
    }
}