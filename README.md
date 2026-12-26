# PEDAL ONE STUDIO website

Static GitHub Pages site for the independent PEDAL ONE STUDIO editor and librarian for Line 6 HX One.

## Checkout and release versions

The landing page shows separate trial and full-license cards for Windows x64, Mac Intel, and Mac Apple Silicon. The Mac cards share the Mac trial and paid checkouts. Polar grants both Mac downloads, and customers choose the file for their processor. `download-config.json` is reserved for a future public artifact and is not loaded by the current page.

`latest.json` has release entries for `windows-x86_64`, `macos-arm64`, and `macos-x86_64`. Keep the top-level `version` equal to `releases.windows-x86_64.version` for older Windows builds.

To enable the direct download after the publisher explicitly authorizes a public release:

1. Build and verify the licensed one-file EXE from the application repository.
2. Create a versioned GitHub Release in `bobritsky/pedalonestudio` and upload the exact verified EXE. Do not use a private Polar URL or a signed/customer-specific URL.
3. Record the release version, date, file size and SHA-256 checksum from that exact uploaded artifact.
4. Add the verified artifact URL as a descriptive download link for its platform. Use the publisher's GitHub release hosting and the exact uploaded artifact URL.
5. Add only useful, verified release metadata and test the link before publication.

Do not publish a download link until the public artifact returns a successful response without authentication. Publishing a new binary requires separate authorization.
