{
  // Carnet de l'accueil : valider une feuille fait passer à la suivante
  const c = document.querySelector('[data-carnet]');
  if (c) {
    const f = [...c.querySelectorAll('.feuille')], fin = c.querySelector('[data-fin]');
    let occupe = false;
    c.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || occupe) return;
      if (b.dataset.act === 'debut') { f.forEach((x, i) => { x.hidden = i > 0; }); f[0].querySelector('button').focus(); return; }
      const i = f.indexOf(b.closest('.feuille')), t = document.createElement('span');
      occupe = true; t.className = 'tampon'; t.textContent = b.dataset.tampon; f[i].append(t);
      setTimeout(() => {
        t.remove(); f[i].hidden = true;
        const n = f[i + 1] || fin; n.hidden = false; n.querySelector('button').focus({ preventScroll: true }); occupe = false;
      }, 800);
    });
  }
  // Formulaire
  const form = document.querySelector('#demande'), retour = document.querySelector('#retour');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.dataset.url) { retour.textContent = 'Le formulaire n’est pas encore relié à une boîte mail : rien n’a été envoyé.'; return; }
    retour.textContent = 'Envoi en cours…';
    try {
      const r = await fetch(form.dataset.url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      form.reset(); retour.textContent = 'Votre demande est bien partie. On vous rappelle au créneau choisi.';
    } catch { retour.textContent = 'L’envoi n’a pas marché. Réessayez ou appelez-nous directement.'; }
  });
  // Menu mobile : plein écran, le reste de la page est mis de côté tant qu'il est ouvert
  const m = document.querySelector('.menu');
  if (m) {
    m.addEventListener('toggle', () => document.querySelectorAll('main,footer').forEach(x => { x.inert = m.open; }));
    m.addEventListener('click', e => { if (e.target.closest('a')) m.open = false; });
    addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; m.querySelector('summary').focus(); } });
    matchMedia('(min-width:1024px)').addEventListener('change', () => { m.open = false; });
  }
  // En-tête : fond translucide et filet dès qu'on défile
  const t = document.querySelector('.entete'), defile = () => t.classList.toggle('defile', scrollY > 10);
  addEventListener('scroll', defile, { passive: true }); defile();
  // Apparition des sections, sauf la première de chaque page et si l'on préfère moins d'animations
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const o = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('vient'); x.target.classList.remove('attend'); o.unobserve(x.target); } }));
    document.querySelectorAll('main>.bande:not(:first-child)').forEach(x => { x.classList.add('attend'); o.observe(x); });
  }
}
