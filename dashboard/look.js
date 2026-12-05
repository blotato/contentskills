// Light or dark. Soft Studio (theme-studio.css) draws both looks with the same layout; dark only swaps its colour
// variables (:root[data-look="dark"]). The choice is kept in this browser; until the user picks one, the light look is shown.
// Load it as a plain script in <head>, so a page never flashes the other look first.
// The button sits at the end of the page's top bar (header.bar or header#bar) when there is one, otherwise in the top-right corner.
(function look() {
  const KEY = 'dashboard.look';
  let saved = null; try { saved = localStorage.getItem(KEY); } catch {}
  let button = null;
  const dark = () => saved === 'dark';
  function apply() {
    const on = dark();
    document.documentElement.dataset.look = on ? 'dark' : 'light';
    if (button) { button.textContent = on ? '☀' : '☾'; button.title = button.ariaLabel = on ? 'Switch to the light look' : 'Switch to the dark look'; }
  }
  apply();
  addEventListener('DOMContentLoaded', () => {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'look-toggle';
    button.addEventListener('click', () => { saved = dark() ? 'light' : 'dark'; try { localStorage.setItem(KEY, saved); } catch {} apply(); });
    const bar = document.querySelector('header.bar, header#bar');
    if (bar) bar.append(button); else { button.classList.add('floating'); document.body.append(button); }
    apply();
  });
})();
