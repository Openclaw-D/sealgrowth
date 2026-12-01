(() => {
  const home = new URL(document.querySelector('a[rel="home"]').href);
  if (new URLSearchParams(location.search).get('lang')?.toLowerCase().startsWith('zh')) {
    home.href = document.querySelector('link[hreflang="zh-CN"]').href;
  }
  location.replace(home.href);
})();
