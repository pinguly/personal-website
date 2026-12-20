/* Optional clipboard support; the email link also works without JavaScript. */
const copyButton = document.querySelector('[data-copy-email]');
if (copyButton && window.isSecureContext && navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const label = copyButton.querySelector('span');
    copyButton.disabled = true;
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copyEmail);
      label.textContent = 'Copied!';
      copyButton.title = 'Email address copied. Click to copy again.';
    } catch {
      label.textContent = 'Try again';
      copyButton.title = 'Copy failed. Try again or select the email address.';
    } finally {
      copyButton.disabled = false;
    }
  });
}
