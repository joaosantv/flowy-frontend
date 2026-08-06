window.FlowSecurity = (() => {
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[character]));

  const safePhone = (value) => String(value ?? '').replace(/\D/g, '').slice(0, 15);
  const safeId = (value) => /^[a-zA-Z0-9-]{1,64}$/.test(String(value ?? '')) ? String(value) : '';
  const encoded = (value) => encodeURIComponent(String(value ?? ''));

  return { escapeHtml, safePhone, safeId, encoded };
})();
