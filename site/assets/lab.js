// Keep bookmarks to both modes of the earlier assessment homepage usable.
const original = new URL(window.location.href);
const fragment = original.hash.slice(1);
const legacyMode = ['startup', 'personal'].includes(original.searchParams.get('mode'));
const labSection = fragment && document.getElementById(fragment);
const oldAnchors = new Set([
  'review', 'what', 'flow', 'report', 'method', 'principles', 'axes', 'tiers', 'stages', 'gates',
  'overall', 'focus', 'cases', 'sample', 'case-1', 'case-2', 'case-3', 'human', 'who', 'gene',
  'where', 'team', 'judgment', 'personal', 'example', 'try', 'open', 'anchors', 'files', 'versions'
]);
if (oldAnchors.has(fragment) || (legacyMode && (!labSection || fragment === 'top'))) {
  const archive = new URL('advisory.html', original);
  archive.search = original.search;
  archive.hash = original.hash;
  window.location.replace(archive);
} else {
  const language = document.querySelector('.lab .lang');
  function syncLanguage() { language.hash = window.location.hash; }
  syncLanguage();
  window.addEventListener('hashchange', syncLanguage);
  // Keep text, visible points and the larger touch targets on the chart's existing selection path.
  const chart = document.querySelector('.rec-chart svg');
  if (chart) {
    const svg = chart.namespaceURI;
    const labels = Array.from(chart.querySelectorAll('text'));
    const points = Array.from(chart.querySelectorAll('circle'));
    for (const [index, label] of labels.entries()) {
      const point = points[index];
      const group = document.createElementNS(svg, 'g');
      group.classList.add('rec-axis');
      group.style.setProperty('--grade', point.getAttribute('fill'));
      const bounds = label.getBBox();
      const hit = document.createElementNS(svg, 'rect');
      hit.classList.add('rec-hit');
      hit.setAttribute('x', bounds.x - 5);
      hit.setAttribute('y', bounds.y - 7);
      hit.setAttribute('width', bounds.width + 10);
      hit.setAttribute('height', Math.max(37, bounds.height + 14));
      hit.setAttribute('fill', 'transparent');
      hit.setAttribute('aria-hidden', 'true');
      label.before(group);
      group.append(hit, point, label);
      hit.addEventListener('click', () => label.dispatchEvent(new MouseEvent('click', {bubbles: true})));
    }
  }

  // The ocean renderer maps document offsets to its five scenes on resize.
  // Expanding the hardware reference or selecting an axis can also change those offsets.
  if (window.ResizeObserver) {
    let previousHeight;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.contentRect.height;
      if (previousHeight !== undefined && height !== previousHeight && window.SEAL_STORY) {
        window.dispatchEvent(new Event('resize'));
      }
      previousHeight = height;
    });
    observer.observe(document.querySelector('main'));
  }
}
