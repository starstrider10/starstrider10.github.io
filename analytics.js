// ponytail: one pageview per document. Keep previews and in-page history out of collection.
(() => {
  if (location.origin !== 'https://www.storyofleo.com' || navigator.doNotTrack === '1') return;

  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.dataset.websiteId = 'df402b22-e89a-4ecd-a474-d73b0181948d';
  script.dataset.autoTrack = 'false';
  script.onload = () => {
    const path = location.pathname === '/index.html' ? '/' : location.pathname;
    const referrer = document.referrer ? new URL(document.referrer).origin : '';
    window.umami?.track(payload => ({ ...payload, url: path, referrer, title: document.title }));
  };
  document.head.append(script);
})();
