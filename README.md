# PEDAL ONE STUDIO website

Static GitHub Pages site for the independent PEDAL ONE STUDIO editor and librarian for Line 6 HX One.

## Public Windows download configuration

The landing page offers exactly two choices: 3-day Free Trial (€0) and Full License (€14.99). Both use Polar for the app download and license key. There is no separate unavailable-download panel. `download-config.json` is reserved for a future public artifact and is not loaded by the current page.

To enable the direct download after the publisher explicitly authorizes a public release:

1. Build and verify the licensed one-file EXE from the application repository.
2. Create a versioned GitHub Release in `bobritsky/pedalonestudio` and upload the exact verified EXE. Do not use a private Polar URL or a signed/customer-specific URL.
3. Record the release version, date, file size and SHA-256 checksum from that exact uploaded artifact.
4. Add the verified artifact URL as a descriptive download link within the existing two-option layout. Use the publisher's GitHub release hosting; do not invent an artifact URL.
5. Add only useful, verified release metadata and test the link before publication.

Do not publish a download link until the public artifact returns a successful response without authentication. Publishing a new binary requires separate authorization.
