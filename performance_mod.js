(() => {
  "use strict";

  const stockName = "HX_One_v3.83.0a_0xc12f13f1.hx1f";
  const stockSize = 2820894;
  const stockMd5 = "c21734a915bd2db460756755b022d850";
  const outputName = "HX_One_v9.10.00_PERFORMANCE_MOD.hx1f";
  const headerSize = 128;

  async function sha256(bytes) {
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
  }

  async function verifyStock(file) {
    if (file.name !== stockName) {
      throw new Error("Choose the official file named " + stockName + ".");
    }
    if (file.size !== stockSize) {
      throw new Error("The file size does not match the official firmware.");
    }

    const stock = new Uint8Array(await file.arrayBuffer());
    const { stockSha256 } = globalThis.performanceModDelta;
    if (md5(stock) !== stockMd5 || await sha256(stock) !== stockSha256) {
      throw new Error("The file checksum does not match the official firmware. Download a fresh copy from Line 6.");
    }

    return stock;
  }

  async function buildFirmware(stock) {
    const { outputSha256, outputSize, edits } = globalThis.performanceModDelta;
    const stockHeader = new DataView(stock.buffer, 0, headerSize);
    const mainSize = stockHeader.getUint32(92);
    const original = pako.inflate(stock.subarray(headerSize));
    const encoder = new TextEncoder();
    const chunks = edits.map(([offset, remove, text]) => [offset, remove, encoder.encode(text)]);
    const growth = chunks.reduce((total, [, remove, bytes]) => total + bytes.length - remove, 0);
    const expanded = new Uint8Array(original.length + growth);
    let read = 0;
    let write = 0;
    for (const [offset, remove, bytes] of chunks) {
      const unchanged = original.subarray(read, offset);
      expanded.set(unchanged, write);
      write += unchanged.length;
      expanded.set(bytes, write);
      write += bytes.length;
      read = offset + remove;
    }
    expanded.set(original.subarray(read), write);

    const stream = pako.deflate(expanded, { level: 9 });
    const output = new Uint8Array(headerSize + stream.length);
    output.set(stock.subarray(0, headerSize));
    output.set(stream, headerSize);
    const header = new DataView(output.buffer, 0, headerSize);
    header.setUint32(4, 120 + stream.length);
    header.setUint32(36, expanded.length);
    header.setUint32(92, mainSize + growth);
    header.setUint32(112, mainSize + growth);
    header.setUint32(124, stream.length);
    output.set(md5.array(expanded), 40);
    for (const offset of [24, 84, 108]) {
      header.setUint32(offset, 0x09100000);
    }

    if (output.length !== outputSize || await sha256(output) !== outputSha256) {
      throw new Error("The generated firmware failed verification. No download was created.");
    }
    return output;
  }

  const form = document.querySelector("#patch-form");
  const picker = document.querySelector("#stock-file");
  const button = document.querySelector("#build-firmware");
  const status = document.querySelector("#patch-status");
  const sourceStatus = document.querySelector("#source-status");
  const download = document.querySelector("#firmware-download");
  const acknowledgements = [...form.querySelectorAll('input[type="checkbox"]')];
  let downloadUrl;
  let verifiedStock;
  let selection = 0;
  let building = false;

  function updateButton() {
    button.disabled = building || !verifiedStock || acknowledgements.some(box => !box.checked);
  }

  for (const box of acknowledgements) {
    box.addEventListener("change", updateButton);
  }

  async function verifySelection() {
    const current = ++selection;
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    downloadUrl = undefined;
    download.removeAttribute("href");
    download.hidden = true;
    verifiedStock = undefined;
    updateButton();
    status.textContent = "";
    delete status.dataset.error;
    delete sourceStatus.dataset.error;
    delete sourceStatus.dataset.verified;

    const file = picker.files[0];
    sourceStatus.textContent = file ? "Checking the official firmware…" : "";
    if (!file) return;
    try {
      const bytes = await verifyStock(file);
      if (current !== selection) return;
      verifiedStock = bytes;
      sourceStatus.dataset.verified = "true";
      sourceStatus.textContent = "✓ Original firmware verified · Compatible version 3.83.00";
    } catch (error) {
      if (current !== selection) return;
      sourceStatus.dataset.error = "true";
      sourceStatus.textContent = error instanceof Error ? error.message : "Could not verify the firmware.";
    }
    updateButton();
  }

  picker.addEventListener("change", verifySelection);
  window.addEventListener("pageshow", verifySelection);

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled || !verifiedStock) return;
    building = picker.disabled = true;
    updateButton();
    delete status.dataset.error;
    status.textContent = "Generating the firmware…";
    try {
      // Let the browser paint the progress message before synchronous compression.
      await new Promise(resolve => setTimeout(resolve, 50));
      const bytes = await buildFirmware(verifiedStock);
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
      downloadUrl = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" }));
      download.href = downloadUrl;
      download.download = outputName;
      download.hidden = false;
      status.textContent = "Verified against the tested 9.10.00 build. Your firmware is ready to save.";
      download.click();
    } catch (error) {
      status.dataset.error = "true";
      status.textContent = error instanceof Error ? error.message : "Could not build the firmware.";
    } finally {
      building = picker.disabled = false;
      updateButton();
    }
  });
})();
