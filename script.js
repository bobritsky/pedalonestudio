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

preserveCheckoutAttribution();
document.getElementById('year').textContent = new Date().getFullYear();
