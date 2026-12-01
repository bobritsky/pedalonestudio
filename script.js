const ALLOWED_DOWNLOAD_HOSTS = new Set(['github.com', 'bobritsky.github.io']);

function preserveCheckoutAttribution() {
  const landingParams = new URLSearchParams(window.location.search);
  document.querySelectorAll('[data-checkout]').forEach((link) => {
    const checkoutUrl = new URL(link.href);
    for (const name of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
      const value = landingParams.get(name);
      if (value) checkoutUrl.searchParams.set(name, value);
    }
    link.href = checkoutUrl.toString();
  });
}

async function configureDownload() {
  const button = document.getElementById('download-button');
  const description = document.getElementById('download-description');
  if (!button || !description) return;
  try {
    const response = await fetch('download-config.json', { cache: 'no-store' });
    if (!response.ok) return;
    const config = await response.json();
    if (config.available !== true || typeof config.url !== 'string') return;
    const url = new URL(config.url);
    const publisherControlled = ALLOWED_DOWNLOAD_HOSTS.has(url.hostname) &&
      (url.hostname !== 'github.com' || url.pathname.startsWith('/bobritsky/'));
    if (url.protocol !== 'https:' || !publisherControlled || !url.pathname.toLowerCase().endsWith('.exe')) return;
    button.href = url.toString();
    button.className = 'button button-primary download-button';
    button.removeAttribute('aria-disabled');
    button.removeAttribute('data-download-state');
    button.textContent = 'Download for Windows';
    description.textContent = 'Download the publisher-hosted Windows executable directly. A trial or paid license key is still required to open the licensed app.';
  } catch (_) {
    // Keep the truthful unavailable state if the static configuration cannot be read.
  }
}

preserveCheckoutAttribution();
configureDownload();
document.getElementById('year').textContent = new Date().getFullYear();
