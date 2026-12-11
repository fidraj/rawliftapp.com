// The one setting the site needs: the App Store link. It's empty until the app is in
// App Store Connect; copy the "Apple ID" number from App Information into APP_ID.
// Until then every "Get RawLift" button reads "Coming soon to the App Store".
export const APP_ID = '6845329915';
export const APP_STORE_URL = APP_ID ? `https://apps.apple.com/app/id${APP_ID}` : '';

for (const a of document.querySelectorAll('[data-appstore]')) {
  if (APP_STORE_URL) {
    a.href = APP_STORE_URL;
  } else {
    a.removeAttribute('href');
    a.setAttribute('aria-disabled', 'true');
    a.textContent = 'Coming soon to the App Store';
  }
}
for (const el of document.querySelectorAll('[data-year]')) el.textContent = new Date().getFullYear();
