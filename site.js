// Paste the page's link here once and every booking button uses it, for example 'https://www.facebook.com/lapitbooth'
const FACEBOOK = '';
const $ = id => document.getElementById(id);

/* try your event name on a card */
const names = { birthday: "Ana's 7th Birthday", wedding: 'Mara and Paolo', gaming: 'Squad Finals Night', pasko: 'Santos Family Christmas' };
let theme = 'birthday';
function draw() {
  const n = $('tryName').value.trim() || names[theme];
  $('card').className = 'card ' + theme; $('cardName').textContent = n; $('cardName').classList.toggle('long', n.length > 20);
  $('cardLogo').src = { gaming: 'logo-light.svg', pasko: 'logo-light.svg', birthday: 'logo-yellow.svg' }[theme] || 'logo-red.svg'; $('tryName').placeholder = names[theme];
  document.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === theme));
}
document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { theme = b.dataset.t; draw(); });
$('tryName').oninput = () => { draw(); $('fName').value = $('tryName').value; };

/* booking message: made on this phone only, nothing is saved or sent */
const now = new Date(), today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$('fDate').min = today;
const fb = /^https:\/\/(www\.|m\.)?(facebook\.com|m\.me)\//.test(FACEBOOK) ? FACEBOOK : '';
if (fb) { $('fb').href = fb; $('fb').hidden = false; }
$('form').onsubmit = async e => {
  e.preventDefault(); const bad = (m, i) => { $('err').textContent = m; $('err').hidden = false; $(i).focus(); }; $('err').hidden = true;
  if (!$('fDate').value) return bad('Choose your event date.', 'fDate');
  if ($('fDate').value < today) return bad('That date has passed. Choose another one.', 'fDate');
  if (!$('fPlace').value.trim()) return bad('Add your venue and city, so we can check the travel.', 'fPlace');
  const d = new Date($('fDate').value + 'T00:00').toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const t = $('fTime').value && new Date('2000-01-01T' + $('fTime').value).toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' });
  const lines = ['Date: ' + d]; if (t) lines.push('Start time: ' + t); lines.push('Venue: ' + $('fPlace').value.trim(), 'Event: ' + $('fType').value); if ($('fName').value.trim()) lines.push('Name on the photos: ' + $('fName').value.trim());
  $('msg').value = 'Hi LapitBooth! Are you free on this date?\n\n' + lines.join('\n');
  let ok = true; try { await navigator.clipboard.writeText($('msg').value); } catch { ok = false; }
  $('done').hidden = false; $('doneMsg').textContent = ok ? (fb ? 'Copied. Open our page, tap Message, then paste it.' : 'Copied. Find LapitBooth on Facebook, tap Message, then paste it.') : 'Press and hold the message below to copy it, then send it to LapitBooth on Facebook.';
  if (!ok) $('msg').select(); $('done').scrollIntoView({ block: 'nearest' });
};
draw();
