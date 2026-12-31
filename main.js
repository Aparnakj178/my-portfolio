{
  const $ = s => document.querySelector(s);
  const ext = 'target="_blank" rel="noopener"';
  if ($('.rows')) $('.rows').innerHTML = PROJECTS.filter(p => p.top).map(p =>
    `<li><a href="${p.url}" ${ext}><span class="big">${p.name}</span><small>${p.about}</small><img src="img/${p.img}.jpg" alt="" loading="lazy"></a></li>`).join('');
  const card = p => `<li class="card"><div class="shot"><img src="img/${p.img}.jpg" alt="${p.name} website home page" width="1280" height="800" loading="lazy" decoding="async"></div>
    <div class="txt"><h3>${p.name}</h3><p>${p.about}</p>${p.role ? `<dl><dt>My contribution</dt><dd>${p.role}</dd><dt>Technologies</dt><dd class="tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</dd></dl>` : ''}<a class="visit" href="${p.url}" ${ext} aria-label="Visit ${p.name} website (opens in a new tab)">Visit website<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 15L15 3M5 3h10v10"/></svg></a></div></li>`;
  const feature = (p, i) => `<li class="feat"><div class="view"><img src="img/${p.img}.jpg" srcset="img/${p.img}.jpg 1280w, img/${p.img}-large.jpg 1920w" sizes="(max-width:960px) 92vw, ${i ? '62vw' : '1240px'}" alt="${p.name} website home page" width="1280" height="800" loading="lazy" decoding="async"></div>
    <div class="info"><div><h3>${p.name}</h3><p>${p.about}</p></div>
    <dl><dt>My contribution</dt><dd>${p.role}</dd><dt>Technologies</dt><dd class="tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</dd></dl>
    <a class="go" href="${p.url}" ${ext} aria-label="Visit ${p.name} website (opens in a new tab)">Visit website<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 15L15 3M5 3h10v10"/></svg></a></div></li>`;
  if ($('.featured')) $('.featured').innerHTML = PROJECTS.filter(p => p.card).map(feature).join('');
  if ($('.works')) $('.works').innerHTML = PROJECTS.map(card).join('');
  if ($('.also ul')) $('.also ul').innerHTML = ALSO.map(p =>
    `<li><b>${p.url ? `<a href="${p.url}" ${ext}>${p.name}</a>` : p.name}</b><span>${p.about}</span></li>`).join('');
  if ($('.track')) {
    const li = SKILLS.map(s => `<li>${s}</li>`).join('');
    $('.track').innerHTML = `<ul>${li}</ul><ul aria-hidden="true">${li}</ul>`;
  }
  if (PHOTO && $('.stage')) {
    document.querySelectorAll('.win').forEach(w => w.remove());
    $('.stage').insertAdjacentHTML('afterbegin', `<img class="photo" src="${PHOTO}" alt="Aparna KJ">`);
  }
  if (GITHUB) {
    $('.acts').insertAdjacentHTML('beforeend', `<a class="btn alt" href="${GITHUB}" ${ext}>GitHub</a>`);
    $('.soc').insertAdjacentHTML('afterbegin', `<a href="${GITHUB}" ${ext} aria-label="GitHub"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-3.160 19.490c.5.090.680-.220.680-.480v-1.700c-2.780.6-3.370-1.340-3.370-1.340-.450-1.160-1.110-1.470-1.110-1.470-.910-.620.070-.610.070-.610 1 .070 1.530 1.030 1.530 1.030.890 1.530 2.340 1.090 2.910.830.090-.650.350-1.090.630-1.340-2.220-.250-4.550-1.110-4.550-4.940 0-1.090.390-1.980 1.030-2.680-.1-.250-.450-1.270.1-2.650 0 0 .840-.270 2.750 1.020a9.600 9.600 0 015 0c1.910-1.290 2.750-1.020 2.750-1.020.550 1.380.2 2.400.1 2.650.640.7 1.030 1.590 1.030 2.680 0 3.840-2.340 4.690-4.570 4.940.360.310.680.920.680 1.850v2.750c0 .270.180.580.690.480A10 10 0 0012 2z"/></svg></a>`);
  }
  // Scalloped edge of the "Let's talk" badge
  if ($('.badge path')) {
    let d = '';
    for (let i = 0; i <= 180; i++) {
      const a = i / 180 * Math.PI * 2, r = 46 + 3.5 * Math.cos(a * 12);
      d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(2) + ' ' + (50 + r * Math.sin(a)).toFixed(2);
    }
    $('.badge path').setAttribute('d', d + 'Z');
  }
}
