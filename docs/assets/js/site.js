(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');
  const sync = () => {
    if (!toggle) return;
    const dark = current() === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', dark ? '라이트 모드 전환' : '다크 모드 전환');
    toggle.textContent = dark ? '☀' : '☾';
  };
  if (toggle) {
    toggle.hidden = false; sync();
    toggle.addEventListener('click', () => {
      root.dataset.theme = current() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('til-theme', root.dataset.theme); } catch (_) {}
      sync();
    });
    if (system.addEventListener) system.addEventListener('change', sync);
  }
  const demo = document.getElementById('layout-demo');
  const code = document.getElementById('layout-code');
  if (demo && code) {
    const styles = {
      grid: 'display: grid;\ngrid-template-columns: repeat(3, minmax(0, 1fr));\ngap: 12px;',
      flex: 'display: flex;\nflex-wrap: wrap;\ngap: 12px;\n/* items: flex: 1 1 110px; */'
    };
    document.querySelectorAll('input[name="layout"]').forEach(input => {
      input.addEventListener('change', () => {
        if (input.checked && Object.hasOwn(styles, input.value)) {
          demo.dataset.layout = input.value;
          code.textContent = styles[input.value];
        }
      });
    });
  }
})();
