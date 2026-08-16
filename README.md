# Toolbox

**Simple, fast, local-first utilities.**

Toolbox is a collection of lightweight browser-based tools designed with privacy and simplicity in mind.

Whenever possible, processing happens entirely on your device. Your files and data stay local instead of being uploaded to a remote server.

## Features

* 🔒 **Privacy-focused** — local processing whenever possible
* ⚡ **Lightweight** — minimal dependencies and fast startup
* 🌐 **Works in the browser** — no installation required
* 📱 **PWA support** — install and use Toolbox like an app
* 🧩 **Modular** — individual utilities can be added independently
* 📴 **Offline-first** — supported tools can continue working without an internet connection

## Available Tools

### PDF Unlocker

Remove password-based PDF restrictions directly in your browser.

PDF processing is performed locally on your device using WebAssembly. Your PDF does not need to be uploaded to a server.

More tools will be added over time.

## Technology

Toolbox is intentionally built with a lightweight web stack:

* HTML
* CSS
* JavaScript
* WebAssembly
* Service Workers
* Web App Manifest

The project avoids large frontend frameworks where they aren't necessary.

## Privacy

Toolbox follows a **local-first** approach.

When a tool can perform its operation entirely on your device, it does so without sending your files or content to a server.

Some future features may require network services. Such features will be clearly identified.

## Development

Clone the repository:

```bash
git clone https://github.com/<your-username>/toolbox.git
cd toolbox
```

Toolbox is primarily a static web application, so most development can be done using a simple local HTTP server.

For example:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Project Structure

```text
toolbox/
├── .github/
│   └── workflows/
├── components/
├── core/
├── tools/
│   └── pdf-unlocker/
├── icons/
├── index.html
├── index.css
├── index.js
├── manifest.webmanifest
├── sw.js
├── LICENSE
└── README.md
```

The project is structured so that reusable components and individual tools can be developed independently.

## Third-Party Software

Toolbox uses third-party software and libraries where necessary.

Third-party licenses and notices are documented separately in:

```text
THIRD-PARTY-NOTICES
```

## License

Toolbox is licensed under the **MIT License**.

See [LICENSE](LICENSE) for the full license text.
