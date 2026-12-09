// The share page: rawliftapp.com/w/#<code>. The workout is in the #fragment, which browsers
// never send to the server; this script decodes it here, in the visitor's browser. The format
// matches shareUrl() in the app's js/share.js: base64url JSON
// { v: 1, n: name, i: [[exerciseId, sets, minReps, maxReps, restSeconds]], c: [custom exercises] }.

const code = decodeURIComponent(location.hash.slice(1)).replace(/[^A-Za-z0-9_-]/g, '');
const $ = (id) => document.getElementById(id);

function decode(text) {
  let s = text.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const json = new TextDecoder().decode(Uint8Array.from(atob(s), (ch) => ch.charCodeAt(0)));
  const d = JSON.parse(json);
  if (d?.v !== 1 || !Array.isArray(d.i)) throw new Error('not a workout');
  return d;
}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}

async function show() {
  let d;
  try {
    d = decode(code);
  } catch {
    $('name').textContent = 'No workout in this link';
    $('meta').textContent = "It may have been cut off when it was copied. Ask for the link again.";
    $('open').remove();
    $('link').closest('.copy-row').remove();
    return;
  }

  const names = await fetch('/w/exercises.json').then((r) => r.json()).catch(() => ({}));
  const custom = new Map((Array.isArray(d.c) ? d.c : []).filter(Array.isArray).map(([id, name, , , , , track]) => [String(id), [String(name || 'Custom exercise'), track === 't' || track === 'wt' ? 1 : 0]]));
  const name = String(d.n || 'Shared workout').slice(0, 60);
  document.title = `${name} · a workout from RawLift`;
  $('name').textContent = name;

  const items = d.i.filter(Array.isArray);
  const sets = items.reduce((a, it) => a + (Number(it[1]) || 0), 0);
  $('meta').textContent = `${items.length} ${items.length === 1 ? 'exercise' : 'exercises'}, ${sets} sets`;
  for (const [id, n, min, max] of items) {
    const [exName, timed] = names[id] || custom.get(String(id)) || ['Exercise', 0];
    const li = el('li', 'box');
    li.append(el('span', 'ex-name', exName));
    const range = Number(min) === Number(max) ? `${min}` : `${min}–${max}`;
    li.append(el('span', 'ex-dose', `${n} ${Number(n) === 1 ? 'set' : 'sets'}, ${range} ${timed ? 'sec' : 'reps'}`));
    $('list').append(li);
  }

  $('open').href = `rawlift://share/${code}`;
  $('link').value = location.href;
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      $('copy').textContent = 'Copied';
    } catch {
      $('link').select();
    }
  };
}

show();
// Another link pasted into the same tab only changes the #fragment: start over with it.
window.addEventListener('hashchange', () => location.reload());
