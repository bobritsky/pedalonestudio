# PEDAL ONE STUDIO website

Static GitHub Pages site for the independent PEDAL ONE STUDIO editor and librarian for Line 6 HX One.

## Public Windows download configuration

`download-config.json` deliberately ships with `available: false`. No publisher-authorized public executable currently exists in this repository or its GitHub Releases, so the landing page truthfully explains that Polar delivers the app after a trial order or purchase.

To enable the direct download after the publisher explicitly authorizes a public release:

1. Build and verify the licensed one-file EXE from the application repository.
2. Create a versioned GitHub Release in `bobritsky/pedalonestudio` and upload the exact verified EXE. Do not use a private Polar URL or a signed/customer-specific URL.
3. Record the release version, date, file size and SHA-256 checksum from that exact uploaded artifact.
4. Set `download-config.json` to `available: true` and add its stable HTTPS `.exe` URL. The site script accepts only `github.com/bobritsky/...` or `bobritsky.github.io` HTTPS executable URLs.
5. Add the verified release metadata to the visible download panel and test the link before publication.

Do not enable the button until the public artifact returns a successful response without authentication. Publishing a new binary, deploying this site, or changing the GitHub Pages branch requires separate authorization.
