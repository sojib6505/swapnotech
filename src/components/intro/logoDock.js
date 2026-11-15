// Locates the REAL navbar logo at runtime without touching Navbar.jsx.
// Navbar.jsx was not available for inspection, so this is a heuristic: visible <img>
// elements whose src contains "logo" (the site logo is /images/logo.png) that sit in
// the top part of the viewport. The Footer logo is far below, so it is ignored.
// If your navbar needs a different target, change this one constant.
export const NAV_LOGO_SELECTOR = 'img[src*="logo"]';

export function findNavLogoRect() {
  const candidates = Array.from(document.querySelectorAll(NAV_LOGO_SELECTOR)).filter(
    (el) => !el.closest('.swp-intro')
  );
  let best = null;
  for (const el of candidates) {
    const r = el.getBoundingClientRect();
    if (r.width < 6 || r.height < 6) continue;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) < 0.05) continue;
    if (r.bottom <= 0 || r.top > window.innerHeight * 0.35) continue;
    if (r.right <= 0 || r.left >= window.innerWidth) continue;
    if (!best || r.top < best.top) best = r;
  }
  return best;
}