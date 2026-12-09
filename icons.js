// bundled food illustrations (inline SVG, offline)
const _o = (c, e) => `<circle cx="24" cy="26" r="15" fill="${c}"/><circle cx="19" cy="21" r="4" fill="#fff" opacity=".25"/><path d="M24 11c-1-4 2-6 6-6-1 4-3 6-6 6z" fill="${e || '#3a9d4a'}"/>`;
const _bowl = (c, t) => `<ellipse cx="24" cy="22" rx="14" ry="7" fill="${c}"/>${t || ''}<path d="M6 24h36c0 11-8 18-18 18S6 35 6 24z" fill="#f4f0e8" stroke="#d9d2c3" stroke-width="1.5"/><path d="M10 30h28" stroke="#e3dccd" stroke-width="2"/>`;
const _long = (c, d) => `<g transform="rotate(-35 24 24)"><rect x="4" y="16" width="40" height="16" rx="8" fill="${c}"/><rect x="9" y="20" width="30" height="2.5" rx="1.2" fill="${d}" opacity=".6"/><rect x="12" y="26" width="24" height="2.5" rx="1.2" fill="${d}" opacity=".6"/></g>`;
const _glass = (c) => `<path d="M12 8h24l-3 34H15z" fill="#e8f2f8" stroke="#bcd3e0" stroke-width="1.5"/><path d="M13.5 20h21l-1.8 22H15.3z" fill="${c}"/>`;
const _cup = (c) => `<path d="M10 14h28l-3 28H13z" fill="#fff" stroke="#cfd8dc" stroke-width="1.5"/><rect x="9" y="9" width="30" height="6" rx="3" fill="${c}"/><rect x="12" y="24" width="24" height="9" fill="${c}" opacity=".25"/>`;
const _nuts = (c) => [[16, 26], [30, 22], [24, 34], [33, 34], [14, 36]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="8" fill="${c}" transform="rotate(${i * 35} ${x} ${y})"/><path d="M${x - 2} ${y - 4}q2 4 0 8" stroke="#00000022" fill="none"/>`).join('');
const _jar = (c, l) => `<rect x="12" y="12" width="24" height="30" rx="6" fill="${c}"/><rect x="14" y="6" width="20" height="8" rx="3" fill="${l}"/><rect x="16" y="22" width="16" height="10" rx="3" fill="#fff" opacity=".55"/>`;
const ICONS = {
  'خيار': _long('#3E9B4F', '#bfe6b8'), 'كوسة مسلوقة': _long('#9CCB6B', '#e9f5d6'),
  'طماطم': _o('#E5483B'), 'تفاح': _o('#D63A3A'), 'برتقال': _o('#F29A2E', '#3a9d4a'),
  'ملوخية مطبوخة': _bowl('#2F7A3A', '<circle cx="18" cy="19" r="2" fill="#4c9a55"/><circle cx="29" cy="20" r="2" fill="#4c9a55"/>'),
  'بيضة مسلوقة': `<ellipse cx="24" cy="26" rx="13" ry="16" fill="#fffdf6" stroke="#e5ddc8" stroke-width="1.5"/><circle cx="24" cy="29" r="6" fill="#F5B82E"/>`,
  'صدر فراخ مشوي': `<path d="M8 28c0-12 14-18 26-14 8 3 8 14 0 18-8 5-26 5-26-4z" fill="#D58B3C"/><path d="M14 24c6-5 14-5 18-1" stroke="#a8631f" stroke-width="2" fill="none"/><path d="M16 31c5 2 11 1 15-2" stroke="#a8631f" stroke-width="2" fill="none"/>`,
  'ورك فراخ مشوي': `<g transform="rotate(-30 24 24)"><ellipse cx="18" cy="24" rx="14" ry="11" fill="#C97A2C"/><rect x="28" y="22" width="14" height="4.5" rx="2" fill="#f1e6cf"/><circle cx="43" cy="21" r="3" fill="#f1e6cf"/><circle cx="43" cy="27" r="3" fill="#f1e6cf"/></g>`,
  'كفتة مشوية': `<rect x="4" y="12" width="40" height="9" rx="4.5" fill="#8B4A24"/><rect x="4" y="26" width="40" height="9" rx="4.5" fill="#9b5a2e"/><path d="M10 16h28M10 30h28" stroke="#5e2f14" stroke-width="1.5" stroke-dasharray="3 3"/>`,
  'لحمة بقري قليلة الدهن': `<path d="M8 22c2-10 20-14 30-6 6 6 0 18-12 20-12 2-20-4-18-14z" fill="#A8472E"/><path d="M14 24c4-6 12-8 18-3" stroke="#e9b3a0" stroke-width="3" fill="none"/><circle cx="30" cy="28" r="3.5" fill="#f1d3c6"/>`,
  'سمك بلطي مشوي': `<ellipse cx="22" cy="24" rx="16" ry="10" fill="#9FB3BF"/><path d="M36 24l10-9v18z" fill="#7d93a1"/><circle cx="12" cy="22" r="2" fill="#222"/><path d="M20 16q4 8 0 16M27 17q3 7 0 14" stroke="#7d93a1" stroke-width="1.5" fill="none"/>`,
  'تونة معلبة في مية': `<ellipse cx="24" cy="16" rx="16" ry="6" fill="#cfd5d9"/><path d="M8 16v18c0 8 32 8 32 0V16c0 7-32 7-32 0z" fill="#e6eaec" stroke="#b6bec3" stroke-width="1.5"/><rect x="8" y="22" width="32" height="10" fill="#2F6FB5"/><ellipse cx="24" cy="16" rx="11" ry="3.5" fill="#E9A58B"/>`,
  'فول مدمس': _bowl('#7A4A25', '<circle cx="16" cy="21" r="1.6" fill="#a56d3c"/><circle cx="24" cy="23" r="1.6" fill="#a56d3c"/><circle cx="31" cy="20" r="1.6" fill="#a56d3c"/><circle cx="22" cy="19" r="1.4" fill="#3a9d4a"/>'),
  'طعمية': `<circle cx="16" cy="28" r="9" fill="#9a6a2a"/><circle cx="31" cy="27" r="9" fill="#a8732f"/><circle cx="23" cy="16" r="9" fill="#8a5c22"/><circle cx="21" cy="14" r="1" fill="#e6d49a"/><circle cx="27" cy="19" r="1" fill="#e6d49a"/><circle cx="14" cy="27" r="1" fill="#e6d49a"/><circle cx="33" cy="26" r="1" fill="#e6d49a"/>`,
  'عدس مطبوخ': _bowl('#D9A03A', '<circle cx="18" cy="20" r="1.4" fill="#f1c566"/><circle cx="27" cy="21" r="1.4" fill="#f1c566"/>'),
  'عيش بلدي': `<ellipse cx="24" cy="25" rx="19" ry="15" fill="#D8A460"/><path d="M8 24c10 3 22 3 32 0" stroke="#a9742e" stroke-width="2" fill="none"/><ellipse cx="20" cy="19" rx="7" ry="3" fill="#fff" opacity=".2"/>`,
  'توست أسمر': `<path d="M10 20c-4-6 2-12 8-10 4-3 12-3 16 0 6-2 12 4 8 10v18H10z" fill="#B27A3A"/><path d="M14 22v14h20V22z" fill="#E7C48B"/>`,
  'أرز أبيض مطبوخ': _bowl('#fffdf6', '<path d="M12 21q6-6 12-3t12 3" stroke="#e3dccd" stroke-width="2" fill="none"/>'),
  'مكرونة مطبوخة': _bowl('#F2C95A', '<path d="M12 22q4-5 8 0t8 0 8 0" stroke="#d8a928" stroke-width="2.5" fill="none"/><circle cx="24" cy="17" r="3" fill="#D84A3A"/>'),
  'بطاطس مسلوقة': `<ellipse cx="24" cy="26" rx="17" ry="13" fill="#D9A95B" transform="rotate(-15 24 26)"/><circle cx="17" cy="23" r="1.3" fill="#a9803a"/><circle cx="28" cy="30" r="1.3" fill="#a9803a"/><circle cx="31" cy="21" r="1.3" fill="#a9803a"/>`,
  'شوفان مطبوخ بالمية': _bowl('#E7D5B3', '<circle cx="18" cy="20" r="1.5" fill="#cdb78d"/><circle cx="27" cy="21" r="1.5" fill="#cdb78d"/><circle cx="23" cy="18" r="2.5" fill="#B33"/>'),
  'لبن نص دسم': _glass('#fffdfb'), 'زبادي قليل الدسم': _cup('#3E9B4F'), 'جبنة قريش': _bowl('#fffdf6', '<circle cx="17" cy="20" r="2" fill="#f1ead8"/><circle cx="25" cy="19" r="2" fill="#f1ead8"/><circle cx="31" cy="21" r="2" fill="#f1ead8"/>'),
  'جبنة بيضا': `<path d="M6 20l18-9 18 9v16L24 44 6 36z" fill="#fbf6e6" stroke="#e1d7b8" stroke-width="1.5"/><path d="M6 20l18 9 18-9M24 29v15" stroke="#e1d7b8" stroke-width="1.5" fill="none"/><circle cx="16" cy="30" r="1.5" fill="#e1d7b8"/>`,
  'موز': `<path d="M8 14c0 18 12 28 34 24-2 4-8 7-16 6C12 42 4 30 6 12z" fill="#F7D13A" stroke="#d9ac1c" stroke-width="1.5"/><path d="M6 12l4-4 2 6z" fill="#8a6a2a"/>`,
  'تمر': `<ellipse cx="15" cy="20" rx="7" ry="11" fill="#5B2E16" transform="rotate(-20 15 20)"/><ellipse cx="29" cy="22" rx="7" ry="11" fill="#6B3A1E" transform="rotate(15 29 22)"/><ellipse cx="22" cy="34" rx="7" ry="10" fill="#4B2410" transform="rotate(80 22 34)"/>`,
  'بطيخ': `<path d="M4 18h40a20 20 0 0 1-40 0z" fill="#3E9B4F"/><path d="M7 18h34a17 17 0 0 1-34 0z" fill="#E5483B"/><ellipse cx="17" cy="25" rx="1.4" ry="2.3" fill="#222"/><ellipse cx="25" cy="29" rx="1.4" ry="2.3" fill="#222"/><ellipse cx="32" cy="24" rx="1.4" ry="2.3" fill="#222"/>`,
  'لوز': _nuts('#C99A5B'), 'فول سوداني محمص': _nuts('#D9B07A'),
  'عسل نحل': _jar('#E39B1B', '#8a5a14'), 'طحينة': _jar('#D9C08F', '#7a5c2a'),
  'سكر': `<path d="M6 24h36c0 11-8 18-18 18S6 35 6 24z" fill="#f4f0e8" stroke="#d9d2c3" stroke-width="1.5"/><path d="M8 24q8-14 16-14t16 14z" fill="#fff" stroke="#e3dccd"/>`,
  'زيت زيتون': `<rect x="18" y="4" width="12" height="10" rx="2" fill="#6b7a2a"/><path d="M18 14h12l6 10v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V24z" fill="#8DA02F"/><rect x="16" y="26" width="16" height="10" rx="2" fill="#fff" opacity=".6"/>`
};

const _cubes = n => n ? [[34, 10], [40, 14]].slice(0, n).map(([x, y]) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1.5" fill="#fff" stroke="#cfc8b8" stroke-width="1" transform="rotate(12 ${x} ${y})"/>`).join('') : '';
const _tea = (c, n, saucer) => `<ellipse cx="24" cy="40" rx="18" ry="4" fill="#e9e4d8"/><path d="M8 18h28v6c0 9-6 15-14 15S8 33 8 24z" fill="#fff" stroke="#d6cfbf" stroke-width="1.5"/><path d="M9.5 18h25v4c0 3-2 5-4 6H13.5c-2-1-4-3-4-6z" fill="${c}"/><path d="M36 21h3a4 4 0 0 1 0 8h-4" fill="none" stroke="#d6cfbf" stroke-width="2.5"/><path d="M17 12q2-3 0-6M24 12q2-3 0-6" stroke="#b9b2a2" stroke-width="1.6" fill="none" opacity=".7"/>${_cubes(n)}`;
const _mug = (c, n) => `<path d="M9 14h26v22a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5z" fill="#fff" stroke="#d6cfbf" stroke-width="1.5"/><path d="M10.5 14h23v6H10.5z" fill="${c}"/><path d="M35 20h4a4 4 0 0 1 0 10h-4" fill="none" stroke="#d6cfbf" stroke-width="2.5"/><path d="M17 10q2-3 0-6M25 10q2-3 0-6" stroke="#b9b2a2" stroke-width="1.6" fill="none" opacity=".7"/>${_cubes(n)}`;
const _tall = (c, c2) => `<path d="M12 8h24l-3 34H15z" fill="#f4f8fb" stroke="#cfdbe3" stroke-width="1.5"/><path d="M13.6 16h20.8l-1.7 26H15.3z" fill="${c}"/><path d="M13.6 16h20.8" stroke="${c2 || c}" stroke-width="2"/><circle cx="20" cy="26" r="2" fill="#fff" opacity=".35"/>`;
const _can = (c) => `<rect x="12" y="8" width="24" height="34" rx="4" fill="${c}"/><rect x="12" y="8" width="24" height="5" rx="2" fill="#cfd5d9"/><rect x="12" y="37" width="24" height="5" rx="2" fill="#cfd5d9"/><path d="M12 25q12-8 24 0v6q-12-8-24 0z" fill="#fff" opacity=".85"/>`;
const _anise = n => `<path d="M10 16h26v8c0 9-6 15-13 15S10 33 10 24z" fill="#fff" stroke="#d6cfbf" stroke-width="1.5"/><path d="M11.5 18h23v6c0 3-2 5-4 6H15.5c-2-1-4-3-4-6z" fill="#E8D08A"/><path d="M36 21h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#d6cfbf" stroke-width="2.5"/><path d="M23 6l1.5 4 4 .3-3 2.7 1 4-3.5-2.2L19.5 17l1-4-3-2.7 4-.3z" fill="#8a5a2a"/>${_cubes(n)}`;
Object.assign(ICONS, {
 'شاي سادة': _tea('#B5651D', 0), 'شاي بمعلقة سكر': _tea('#B5651D', 1), 'شاي بمعلقتين سكر': _tea('#B5651D', 2),
 'قهوة سادة': _tea('#4A2A14', 0), 'قهوة بمعلقة سكر': _tea('#4A2A14', 1),
 'نسكافيه بالمية': _mug('#6B3F22', 0), 'نسكافيه بلبن ومعلقة سكر': _mug('#B98A5E', 1), 'كاكاو بلبن': _mug('#7A4430', 0),
 'لبن كامل الدسم (مشروب)': _tall('#fffdfb', '#e8eef2'), 'ينسون': _anise(0), 'ينسون بمعلقة سكر': _anise(1), 'كركديه سادة': _tall('#B3202F', '#d8404f'),
 'عصير برتقال طازج': _tall('#F5A22B', '#f8bd5a'), 'عصير مانجو': _tall('#F4B320', '#f7cd5c'), 'عصير جوافة': _tall('#EE7C8E', '#f3a1ae'),
 'كولا': _can('#B3202F'), 'صودا دايت': _can('#4a5a66')
});
function fimg(f, px) { const g = ICONS[f.n] || _o('#9bb'); return `<svg viewBox="0 0 48 48" width="${px}" height="${px}" aria-hidden="true">${g}</svg>`; }
