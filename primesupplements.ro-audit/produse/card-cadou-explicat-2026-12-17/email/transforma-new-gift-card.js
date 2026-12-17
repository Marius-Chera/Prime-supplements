// E-mailul Shopify „New gift card” (Setări → Notificări → Clienți → New gift card), 17.12.2026.
// Pornește de la șablonul IMPLICIT Shopify (butonul „Revert to default” îl readuce) și aplică schimbările
// de mai jos: antet negru cu logo alb + linie roșie, poza cardului Prime, sumă și dată în format românesc,
// texte la „tu”, butoane cu majuscule (Poppins), subsol negru. Rulat în pagina de editare, în Chrome.
function transformaCorp(s) {
  const r = (re, to) => {
    const n = (s.match(re) || []).length;
    if (!n) throw new Error('lipsește: ' + re);
    s = s.replace(re, to);
    return n;
  };
  const log = {};
  // 1. Antet negru cu logo alb și linie roșie de 4 px (în locul logoului color pe alb).
  log.logo = r(
    /<table([^>]*)class="giftcard__doubletopmargin">(\s*<tr>\s*<td>\s*)<img src="\{\{shop\.email_logo_url\}\}"[^>]*>/g,
    '<table$1class="giftcard__doubletopmargin" width="100%" style="width:100%;">$2' +
      '<table role="presentation" width="100%" style="width:100%;border-collapse:collapse;"><tr>' +
      '<td align="center" style="background:#000000;padding:22px 20px;border-bottom:4px solid #ec1e24;">' +
      '<img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/afiliati-logo-prime-alb.png" alt="Prime Supplements" width="190" style="width:190px;max-width:100%;height:auto;display:block;margin:0 auto;">' +
      '</td></tr></table>'
  );
  // 2. Suma fără „RON” dublat: „100,00 lei”.
  log.suma = r(/gift_card\.initial_value \| money_with_currency/g, 'gift_card.initial_value | money');
  // 3. Data în format românesc.
  log.data = r(/Expiră pe (\{% if buyer_email_rtl == true %\}[^{]*\{% endif %\})?\{\{ gift_card\.expires_on \| date: '%B %e, %Y' \}\}/g,
    "Valabil până pe $1{{ gift_card.expires_on | date: '%d.%m.%Y' }}");
  // 4. Poza cardului Prime în locul cadoului portocaliu Shopify.
  log.poza = r(/<img src="\{\{ 'gift-card\/card\.jpg' \| shopify_asset_url \}\}" alt="Imagine card cadou" width="240" height="160">/g,
    '<img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/card-cadou-prime-supplements.png?width=600" alt="Card cadou Prime Supplements" width="260" height="260" style="width:260px;height:auto;border-radius:8px;">');
  // 5. Textele.
  log.salut = r(/Bună ziua, /g, 'Salut, ');
  log.primit = r(/, ai primit un card cadou de la /g, '! Ai primit un card cadou Prime Supplements de la ');
  log.cod = r(/Folosește codul cardului cadou online/g, 'Codul cardului (îl scrii la plată, în câmpul pentru cod de reducere sau card cadou)');
  log.buton = r(/Vizitează magazinul online/g, 'Alege produsele');
  log.sold = r(/Vezi soldul cardului cadou/g, 'Vezi cât a rămas pe card');
  log.subsol = r(/Dacă aveți întrebări, răspundeți la acest e-mail sau contactați-ne la /g, 'Ai întrebări? Răspunde la acest e-mail sau scrie-ne la ');
  // 6. Stil: Poppins, butoane cu majuscule, subsol negru.
  log.stil = r(/<\/style>\s*<\/head>/, [
    '  body, td, p, a, span { font-family: Poppins, Arial, sans-serif; }',
    '    .button__cell { border-radius: 3px; }',
    '    .button__text { text-transform: uppercase; font-weight: 700; font-size: 14px; letter-spacing: 0.5px; }',
    '    .giftcard__title { font-weight: 700; color: #111111; }',
    '    .footer__cell { background: #000000; padding-top: 24px; padding-bottom: 24px; }',
    '    .disclaimer__subtext { color: #bbbbbb; }',
    '    .disclaimer__subtext a { color: #ffffff !important; }',
    '  </style>',
    '  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">',
    '</head>'
  ].join('\n'));
  return { s, log };
}

const SUBIECT_NOU =
  'Card cadou Prime Supplements de {{ gift_card.initial_value | money_without_trailing_zeros }}' +
  '{% if gift_card.recipient and gift_card.customer %} de la {% if gift_card.customer.name != blank %}{{ gift_card.customer.name }}' +
  '{% elsif gift_card.customer.email != blank %}{{ gift_card.customer.email }}{% else %}{{ gift_card.customer.phone }}{% endif %}{% endif %}';
