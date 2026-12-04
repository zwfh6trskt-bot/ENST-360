/* =====================================================================
   ENSTP 360 · round 9 — Transport (rubriques en verre), covoiturage,
   Wall of Legacy. Chargé après app8.js.
   ===================================================================== */
Object.assign(P, {
  car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2M9 17h6M3 12h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>'
});

/* ---------- Transport ---------- */
var TR9 = {};
function acc9(id, icon, c, title, meta, body) {
  var col = CL5[c % CL5.length];
  return '<details class="rb6 tr9" data-rb="' + id + '" data-tr9="' + id + '"' + (TR9.open === id ? ' open' : '') + '><summary><span class="ico" style="background:' + col[0] + ';color:' + col[1] + '">' + ic(icon, 19, '', 1.8) + '</span><span class="rb6-t"><b>' + esc(title) + '</b><small>' + esc(meta) + '</small></span><i class="acc-c" aria-hidden="true"></i></summary><div class="tr9-b">' + body + '</div></details>';
}
function map9(url) { return '<a class="r5btn" href="' + url + '" target="_blank" rel="noopener noreferrer">' + ic('map-pin', 15) + ' ' + esc(L3('Localisation', 'Location', 'الموقع')) + ' ' + ic('arrow-up-right', 13) + '</a>'; }
function cous9() {
  TR6.op = 'cous';
  return '<p class="r5p">' + esc(L3('Les bus COUS stationnent à deux endroits :', 'COUS buses park at two places:', 'تتوقف حافلات الخدمات الجامعية في مكانين:')) + '</p><ul class="tr9-ul"><li>' +
    esc(L3('à l’extérieur de l’ENSTP, à côté du portail ;', 'outside ENSTP, next to the gate;', 'خارج المدرسة ENSTP، بجانب البوابة؛')) + '</li><li>' +
    esc(L3('à l’extérieur de l’ENS, à côté de la gare routière des bus ETUSA.', 'outside ENS, next to the ETUSA bus station.', 'خارج المدرسة العليا للأساتذة ENS، بجانب محطة حافلات ETUSA.')) + '</li></ul>' +
    map9(COUS9.map) + '<div class="tr6" id="tr6"><label class="tr6-q">' + ic('search', 16) + '<input id="tr6-q" type="search" autocomplete="off" placeholder="' + esc(L2(TRL6).search) + '" value="' + esc(TR6.q) + '"></label><div id="tr6-body">' + tr6Body() + '</div></div>';
}
function kouba9() {
  return map9(mapsUrl(KOUBA9)) + '<p class="tr9-ar" lang="ar" dir="rtl">' + KOUBA9 + '</p><h3 class="tr9-h">🚌 Gare Routière de Kouba (ETUSA) — Destinations</h3><div class="tr9-lines" lang="fr" dir="ltr">' +
    LINES9.map(function (l) { return '<article><b class="tr9-n">' + (l[0] ? 'Ligne ' + l[0] : 'Nouvelle') + '</b><div><small>Destination principale</small><strong>' + esc(l[1]) + '</strong><small>Correspondances clés</small><span>' + esc(l[2]) + '</span></div></article>'; }).join('') + '</div>';
}
function taxi9() { return '<p class="r5p">' + esc(L3('Point de prise en charge recommandé :', 'Recommended pick-up point:', 'نقطة الركوب الموصى بها:')) + '</p>' + map9(TAXI9); }
function rail9() {
  return '<div lang="fr" dir="ltr"><p class="r5p"><b>Accès depuis Kouba :</b> Bus ETUSA <b>Ligne 89</b> jusqu’au pôle <b>Ruisseau (Les Fusillés)</b>.</p><div class="tr9-rail">' +
    RAIL9.map(function (d) { return '<section><h4>' + esc(d[0]) + '</h4><ol>' + d[1].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>'; }).join('') +
    '</div><div class="tr9-fare">🎟 <b>Tarifs des tickets :</b><br>• <b>Métro seul :</b> 50 DA &nbsp;|&nbsp; <b>Tramway seul :</b> 40 DA &nbsp;|&nbsp; <b>Combiné Métro + Tramway :</b> 70 DA (valable 3h)</div></div>';
}
function transport9Html() {
  return '<div class="tr9-list">' +
    acc9('t-cov', 'car', 1, L3('Covoiturage', 'Carpooling', 'النقل المشترك'), L3('Proposer ou trouver un trajet', 'Offer or find a ride', 'اعرض رحلة أو ابحث عنها'), '<div id="cv9">' + cv9Inner() + '</div>') +
    acc9('t-cous', 'bus', 2, L2(TRL6).cous, L3('Arrêts et horaires', 'Stops and timetables', 'المواقف والمواقيت'), cous9()) +
    acc9('t-kouba', 'map-pin', 3, L3('Gare routière de Kouba - ETUSA', 'Kouba bus station - ETUSA', 'محطة حافلات القبة - ETUSA'), L3('Lignes et destinations', 'Lines and destinations', 'الخطوط والوجهات'), kouba9()) +
    acc9('t-taxi', 'car', 4, L3('Taxis individuels (compteur)', 'Metered taxis', 'سيارات الأجرة (بالعداد)'), L3('Point de prise en charge', 'Pick-up point', 'نقطة الركوب'), taxi9()) +
    acc9('t-rail', 'route', 5, L3('Métro & Tramway (via Ruisseau)', 'Metro & Tram (via Ruisseau)', 'المترو والترامواي (عبر الرويسو)'), L3('Stations et tarifs', 'Stations and fares', 'المحطات والتسعيرة'), rail9()) +
    '</div>';
}
document.addEventListener('toggle', function (e) {
  var d = e.target; if (!d || !d.getAttribute || !d.getAttribute('data-tr9')) return;
  var id = d.getAttribute('data-tr9');
  if (d.open) { TR9.open = id; if (id === 't-cov') cv9Load(); } else if (TR9.open === id) TR9.open = '';
}, true);

/* ---------- Covoiturage (table carpool_offers, base enstp360) ---------- */
var CV9 = { rows: [], state: 'idle', form: false, err: '', busy: false, f: {} };
function cv9Inner() {
  var h = '<p class="r5p">' + esc(L3('Proposez des places dans votre voiture ou contactez un étudiant qui fait le même trajet.', 'Offer seats in your car or contact a student going your way.', 'اعرض مقاعد في سيارتك أو اتصل بطالب يسلك نفس الطريق.')) + '</p>';
  if (!auUid()) return h + '<p class="ed-note">' + esc(L3('Connectez-vous avec votre compte étudiant : les coordonnées ne sont visibles que par les étudiants inscrits.', 'Sign in with your student account: contact details are only visible to registered students.', 'سجّل الدخول بحسابك الطلابي: معلومات الاتصال تظهر للطلبة المسجلين فقط.')) + '</p><button type="button" class="r5btn" data-profile="1">' + ic('user', 15) + ' ' + esc(L3('Se connecter', 'Sign in', 'تسجيل الدخول')) + '</button>';
  if (CV9.state === 'idle' || CV9.state === 'loading') return h + '<p class="ed-note">' + esc(L3('Chargement…', 'Loading…', 'جارٍ التحميل…')) + '</p>';
  if (CV9.state === 'error') return h + '<p class="ed-note">' + esc(L3('Impossible de charger les annonces.', 'Rides cannot be loaded.', 'تعذر تحميل الإعلانات.')) + ' <button type="button" class="lnk" data-cv9="reload">' + esc(L3('Réessayer', 'Retry', 'إعادة المحاولة')) + '</button></p>';
  var f = CV9.f, lv = [['1', '1re'], ['2', '2e'], ['3', '3e'], ['4', '4e'], ['5', '5e']];
  var pick = function (name, opts) { return '<div class="cv9-pick">' + opts.map(function (o) { return '<label><input type="radio" name="' + name + '" value="' + o[0] + '" required' + (f[name] === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div>'; };
  if (CV9.form) h += '<form id="cv9-form" class="cv9-form">' +
    '<label>' + esc(L3('Nom', 'Name', 'الاسم')) + '<input name="name" required minlength="2" maxlength="60" value="' + esc(f.name || (AU.prof ? AU.prof.full_name : '')) + '"></label>' +
    '<fieldset><legend>' + esc(L3('Niveau', 'Year', 'المستوى')) + '</legend>' + pick('year', lv) + '</fieldset>' +
    '<label>' + esc(L3('Destination quotidienne', 'Daily destination', 'الوجهة اليومية')) + '<input name="destination" required minlength="2" maxlength="120" value="' + esc(f.destination || '') + '"></label>' +
    '<fieldset><legend>' + esc(L3('Places disponibles', 'Seats', 'عدد المقاعد')) + '</legend>' + pick('seats', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']]) + '</fieldset>' +
    '<label>' + esc(L3('Contact (téléphone ou réseau social)', 'Contact (phone or social media)', 'الاتصال (هاتف أو شبكة اجتماعية)')) + '<input name="contact" required minlength="3" maxlength="160" dir="ltr" value="' + esc(f.contact || '') + '"></label>' +
    (CV9.err ? '<p class="auth-err" role="alert">' + esc(CV9.err) + '</p>' : '') +
    '<div class="r5acts"><button class="r5btn" type="submit"' + (CV9.busy ? ' disabled' : '') + '>' + esc(L3('Publier', 'Publish', 'نشر')) + '</button><button class="r5out" type="button" data-cv9="close">' + esc(L3('Annuler', 'Cancel', 'إلغاء')) + '</button></div></form>';
  else h += '<div class="r5acts"><button type="button" class="r5btn" data-cv9="new">' + ic('car', 15) + ' ' + esc(L3('Proposer un trajet', 'Offer a ride', 'اعرض رحلة')) + '</button><button type="button" class="r5out" data-cv9="reload">' + esc(L3('Actualiser', 'Refresh', 'تحديث')) + '</button></div>' + (CV9.err ? '<p class="auth-err" role="alert">' + esc(CV9.err) + '</p>' : '');
  if (!CV9.rows.length) return h + '<p class="ed-note">' + esc(L3('Aucune annonce pour le moment.', 'No ride yet.', 'لا توجد إعلانات بعد.')) + '</p>';
  return h + '<div class="cv9-list">' + CV9.rows.map(function (r) {
    var c = r.contact || '', tel = /^\+?[\d\s().-]{8,20}$/.test(c) ? 'tel:' + c.replace(/[^\d+]/g, '') : /^https:\/\/\S+$/.test(c) ? c : '';
    return '<article class="cv9-c' + (r.available ? '' : ' off') + '"><header><b>' + esc(r.name) + '</b><span class="st6 ' + (r.available ? 'open' : 'closed') + '">' + esc(r.available ? L3('Disponible', 'Available', 'متاح') : L3('Indisponible', 'Not available', 'غير متاح')) + '</span></header>' +
      '<p>' + ic('map-pin', 14) + ' ' + esc(r.destination) + '</p><p class="cv9-m">' + esc(lv[r.year - 1][1] + ' ' + L3('année', 'year', 'سنة') + ' · ' + r.seats + ' ' + L3('place(s)', 'seat(s)', 'مقعد')) + '</p>' +
      (r.available && c ? '<p class="cv9-ct">' + esc(L3('Contact', 'Contact', 'الاتصال')) + ' : <bdi>' + esc(c) + '</bdi></p>' + (tel ? '<a class="r5btn" href="' + esc(tel) + '"' + (tel.indexOf('tel:') ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + ic('message', 15) + ' ' + esc(L3('Demander à rejoindre', 'Ask to join', 'اطلب الانضمام')) + '</a>' : '') : '') +
      (r.mine || AU.admin ? '<div class="r5acts"><button type="button" class="r5out" data-cv9="toggle" data-id="' + esc(r.id) + '" data-v="' + (r.available ? '0' : '1') + '">' + esc(r.available ? L3('Plus disponible', 'Not available anymore', 'لم يعد متاحًا') : L3('Disponible à nouveau', 'Available again', 'متاح من جديد')) + '</button><button type="button" class="lnk" data-cv9="del" data-id="' + esc(r.id) + '">' + esc(L3('Supprimer', 'Delete', 'حذف')) + '</button></div>' : '') + '</article>';
  }).join('') + '</div>';
}
function cv9Paint() { var el = document.getElementById('cv9'); if (el) el.innerHTML = cv9Inner(); }
function cv9Load(quiet) {
  if (!auUid()) { CV9.state = 'idle'; CV9.rows = []; return cv9Paint(); }
  if (!quiet && CV9.state !== 'ready') { CV9.state = 'loading'; cv9Paint(); }
  rest7('rpc/carpool_list', { body: {} }).then(function (j) { CV9.rows = j || []; CV9.state = 'ready'; if (!CV9.form) cv9Paint(); }).catch(function () { if (!quiet) { CV9.state = 'error'; cv9Paint(); } });
}
function cv9Err(e) {
  var m = String((e && e.message) || '');
  if (/too_many/.test(m)) return L3('Vous avez déjà 3 annonces : supprimez-en une.', 'You already have 3 rides: delete one.', 'لديك 3 إعلانات: احذف واحدًا.');
  if (/row-level security/.test(m)) return L3('Complétez d’abord votre profil étudiant.', 'Complete your student profile first.', 'أكمل ملفك الطلابي أولاً.');
  return L3('Opération impossible. Réessayez.', 'That did not work. Try again.', 'تعذرت العملية. أعد المحاولة.');
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-cv9]'); if (!b) return;
  var a = b.getAttribute('data-cv9'), id = encodeURIComponent(b.getAttribute('data-id') || ''); CV9.err = '';
  if (a === 'new') { CV9.form = true; CV9.f = {}; return cv9Paint(); }
  if (a === 'close') { CV9.form = false; return cv9Paint(); }
  if (a === 'reload') { CV9.state = 'idle'; return cv9Load(); }
  if (a === 'del' && !window.confirm(L3('Supprimer cette annonce ?', 'Delete this ride?', 'حذف هذا الإعلان؟'))) return;
  b.disabled = true;
  rest7('carpool_offers?id=eq.' + id, a === 'del' ? { method: 'DELETE' } : { method: 'PATCH', body: { available: b.getAttribute('data-v') === '1' } })
    .then(function () { cv9Load(true); }).catch(function (er) { CV9.err = cv9Err(er); cv9Paint(); });
});
document.addEventListener('submit', function (e) {
  if (!e.target || e.target.id !== 'cv9-form') return;
  e.preventDefault(); if (CV9.busy) return;
  var o = acRead(e.target); o.year = e.target.elements.year.value; o.seats = e.target.elements.seats.value;
  CV9.f = o; CV9.busy = true; CV9.err = ''; cv9Paint();
  rest7('carpool_offers', { body: { name: o.name, year: +o.year, destination: o.destination, seats: +o.seats, contact: o.contact } })
    .then(function () { CV9.busy = false; CV9.form = false; cv9Load(true); }).catch(function (er) { CV9.busy = false; CV9.err = cv9Err(er); cv9Paint(); });
});
setInterval(function () { if (!document.hidden && TR9.open === 't-cov' && document.getElementById('cv9') && !CV9.form) cv9Load(true); }, 30000);

/* ---------- Wall of Legacy ---------- */
var TXT9 = {
  hi: 'Bienvenue sur le Wall of Legacy.',
  p: ['Cet espace est bien plus qu’une simple vitrine : il représente une trace de notre passage, de notre travail et de notre engagement.',
    'Nous sommes l’équipe gagnante, fiers du chemin parcouru, des défis relevés et de cette aventure qui nous a permis de porter haut les couleurs de l’ENSTP.',
    'Mais une victoire ne marque pas une fin. Elle devient le point de départ d’un héritage que nous souhaitons transmettre aux générations suivantes.',
    'Parce que les projets passent, les équipes se succèdent, mais les souvenirs et les accomplissements restent.'],
  vh: 'Pour les générations à venir',
  v: ['Chaque génération laisse derrière elle une empreinte. Cette vidéo est notre manière de transmettre un morceau de notre histoire, de partager les moments qui ont marqué notre parcours et de laisser un témoignage à ceux qui prendront la relève.',
    'À vous qui découvrirez ces images dans les années à venir : continuez à rêver, à entreprendre et à repousser les limites. À votre tour d’écrire la suite de cette histoire.']
};
function video9() {
  var v = LEGACY9.video, m;
  if (!v) return '<div class="wl9-empty">' + ic('video', 30) + '<span>Vidéo à venir</span></div>';
  if ((m = v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/))) v = 'https://www.youtube-nocookie.com/embed/' + m[1];
  else if ((m = v.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) v = 'https://drive.google.com/file/d/' + m[1] + '/preview';
  else return '<video controls playsinline preload="metadata" src="' + esc(v) + '"' + (LEGACY9.poster ? ' poster="' + esc(LEGACY9.poster) + '"' : '') + '></video>';
  return '<iframe src="' + esc(v) + '" title="' + esc(TXT9.vh) + '" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
}
function legacyPage9() {
  var p = function (t) { return '<p>' + esc(t) + '</p>'; };
  return '<main class="rp x-wrap sp6 sp7 wl9" data-page="wall/legacy"><nav class="crumb" aria-label="Breadcrumb"><a href="#/">' + esc(T6().home) + '</a></nav>' +
    '<div lang="fr" dir="ltr"><header class="wl9-hd"><span class="eyebrow">ENSTP 360</span><h1 class="gold9">Wall of Legacy</h1></header>' +
    '<section class="wl9-msg"><h2>' + esc(TXT9.hi) + '</h2>' + TXT9.p.map(p).join('') + '</section>' +
    '<figure class="wl9-trophy">' + (LEGACY9.trophy ? '<img src="' + esc(LEGACY9.trophy) + '" alt="Trophée remporté par notre équipe">' : '<div class="wl9-empty">' + ic('trophy', 34) + '<span>Photo du trophée à venir</span></div>') + '</figure>' +
    '<section class="wl9-vid"><h2>' + esc(TXT9.vh) + '</h2>' + TXT9.v.map(p).join('') + '<div class="wl9-player">' + video9() + '</div></section></div></main>';
}

/* confettis dorés : un seul canvas derrière le contenu, intensité liée au défilement */
var FX9 = null;
function fx9Stop() {
  if (!FX9) return;
  cancelAnimationFrame(FX9.raf); window.removeEventListener('resize', FX9.size);
  if (FX9.c.parentNode) FX9.c.parentNode.removeChild(FX9.c);
  document.body.classList.remove('wl9-on'); FX9 = null;
}
function fx9Start() {
  fx9Stop();
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas'), x = c.getContext('2d'); if (!x) return;
  c.className = 'wl9-fx'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c); document.body.classList.add('wl9-on');
  var W, H, f = FX9 = { c: c, raf: 0 }, cols = ['#d4a017', '#e9b64a', '#f6dc9c', '#b8860b', '#fff1c1', '#c99a2e'];
  f.size = function () { var d = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  f.size(); window.addEventListener('resize', f.size);
  var N = window.innerWidth < 700 ? 110 : 200, level = 1, last = 0, ps = [];
  var spawn = function (p, top) { p.x = Math.random() * W; p.y = top ? -20 - Math.random() * 60 : Math.random() * H - H; p.s = 4 + Math.random() * 7; p.v = 45 + Math.random() * 95; p.w = Math.random() * 6.28; p.r = Math.random() * 6.28; p.vr = (Math.random() - .5) * 4; p.k = Math.random() * 3 | 0; p.col = cols[Math.random() * cols.length | 0]; return p; };
  for (var i = 0; i < N; i++) ps.push(spawn({}, false));
  (function step(t) {
    if (FX9 !== f) return;
    var dt = last && t ? Math.min((t - last) / 1000, .05) : .016; last = t || 0;
    var max = document.documentElement.scrollHeight - H, q = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    level += ((1 - .88 * q) - level) * Math.min(1, dt * 2.5);
    x.clearRect(0, 0, W, H);
    var n = Math.max(10, Math.round(N * level));
    for (var i = 0; i < n; i++) {
      var p = ps[i]; p.y += p.v * dt; p.w += dt * 2; p.r += p.vr * dt; p.x += Math.sin(p.w) * 22 * dt;
      if (p.y > H + 20) spawn(p, true);
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, .25 + Math.abs(Math.cos(p.w * 1.7)) * .75);
      x.globalAlpha = .45 + .5 * level; x.fillStyle = Math.cos(p.w * 1.7) > .96 ? '#fffbe8' : p.col;
      if (p.k === 0) x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66);
      else if (p.k === 1) { x.beginPath(); x.arc(0, 0, p.s * .38, 0, 6.29); x.fill(); }
      else x.fillRect(-p.s / 6, -p.s, p.s / 3, p.s * 2);
      x.restore();
    }
    f.raf = requestAnimationFrame(step);
  })(0);
}

/* ---------- accueil : sous le titre, les sous-rubriques en un ou deux mots ---------- */
var META9 = {
  'p-plan': ['Plan', 'Map', 'المخطط'], 'p-photos': ['Photos', 'Photos', 'الصور'],
  'e-edt': ['Emplois du temps', 'Timetables', 'جداول التوقيت'], 'e-tch': ['Enseignants', 'Teachers', 'الأساتذة'],
  's-proc': ['Démarches', 'Procedures', 'الإجراءات'], 's-bourse': ['Bourse', 'Grant', 'المنحة'],
  'v-eat': ['Manger', 'Food', 'الأكل'], 'v-trans': ['Transport', 'Transport', 'النقل'], 'v-health': ['Santé', 'Health', 'الصحة'], 'v-print': ['Impression', 'Printing', 'الطباعة'],
  'l-clubs': ['Clubs', 'Clubs', 'النوادي'], 'l-sport': ['Sport', 'Sport', 'الرياضة'], 'l-out': ['Sorties', 'Outings', 'الخرجات'],
  'r-men': ['Hommes', 'Men', 'رجال'], 'r-women': ['Femmes', 'Women', 'نساء'], 'r-howto': ['Inscription', 'Registration', 'التسجيل'], 'r-transfer': ['Transfert', 'Transfer', 'التحويل'],
  't-tips': ['Conseils', 'Tips', 'نصائح'], 't-reco': ['Recommandations', 'Recommendations', 'توصيات'], 't-reports': ['Rapports', 'Reports', 'التقارير'],
  'incubateur': ['Incubateur', 'Incubator', 'الحاضنة'], 'cde': ['CDE', 'CDE', 'CDE'],
  'b-book': ['Livres', 'Books', 'الكتب'], 'b-drives': ['Drives', 'Drives', 'Drive'], 'b-pfe': ['Mémoires', 'Theses', 'المذكرات'], 'b-guides': ['Guides', 'Guides', 'الأدلة'],
  'o-wall': ['Annonces', 'Listings', 'الإعلانات'], 'o-post': ['Publier', 'Post', 'نشر']
};
function rbMeta(k) {
  var i = lang === 'ar' ? 2 : lang === 'en' ? 1 : 0;
  return (rbSubs(k) || []).map(function (s) { return META9[s[0]] ? META9[s[0]][i] : s[1]; }).join(lang === 'ar' ? '، ' : ', ');
}

/* ---------- branchements ---------- */
function rbSubs(k) {
  if (k === 'wall') return [['legacy', 'Wall of Legacy', function () { return ''; }]];
  var s = RBSUBS8(k);
  if (k === 'pratique') s = s.map(function (x) { return x[0] === 'v-trans' ? ['v-trans', x[1], transport9Html] : x; });
  return s;
}
function rbTitle(k) { return k === 'wall' ? 'Wall of Legacy' : RBTITLE8(k); }
function subPage(k, id) { return k === 'wall' && id === 'legacy' ? legacyPage9() : SUBPAGE8(k, id); }
function wallRow9() {
  var col = CL5[0];
  return '<details class="rb6 wl9-card"><summary data-wl9="1" role="link"><span class="rb6-n" aria-hidden="true"></span><span class="ico" style="background:' + col[0] + ';color:' + col[1] + '">' + ic('trophy', 19, '', 1.8) + '</span><span class="rb6-t"><b class="gold9" lang="en" dir="ltr">Wall of Legacy</b><small>' + esc(L3('Mémoire et victoire', 'Memory and victory', 'ذاكرة وانتصار')) + '</small></span><i class="wl9-go" aria-hidden="true">' + ic('arrow-right', 16, 'rtl-flip') + '</i></summary></details>';
}
function rbRow(b, i) { return ROWS8(b, i) + (b === RB7[RB7.length - 1] ? wallRow9() : ''); }
document.addEventListener('click', function (e) {
  if (!(e.target.closest && e.target.closest('[data-wl9]'))) return;
  e.preventDefault(); location.hash = '#/r/wall/legacy';
});
function after6(r) {
  AFTER8(r);
  if (r.name === 'sub' && r.slug === 'wall') { if (!FX9) fx9Start(); } else fx9Stop();
  if (document.getElementById('cv9') && TR9.open === 't-cov') cv9Load();
}
render();
