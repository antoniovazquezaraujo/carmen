import { names, note, spell, rows, degrees, chord, inspect, Keyboard, synthesizer } from './instrument.mjs';

const $ = id => document.getElementById(id);
const synth = synthesizer();
const keyboard = new Keyboard(synth.start);
const pads = new Map();
const tones = midi => midi.map(n => names[n % 12]).join('');
const index = (family, key) => nodes.findIndex(n => n.family === family && n.key === key);
const title = node => node.family + ' · ' + note(names[node.center]);
const current = () => nodes[routes[route]?.[step]];
const showStatus = (text, error = false) => {
  $('status').classList.toggle('error', error);
  $('status').textContent = text;
};

let nodes = [];
let routes = [];
let route = 0;
let step = 0;
let preview = null;
let previous = null;
let requestId = 0;

function options(id, entries, value) {
  $(id).replaceChildren(...entries.map(([key, text]) => new Option(text, key)));
  if (value !== undefined) $(id).value = String(value);
}

function originOptions() {
  const source = nodes[index($('from').value, Number($('fromKey').value))];
  options('pair', [['', 'Libre'], ...source.pairs.map(p => [p, spell(p, '–')])]);
  options('triad', [['', 'Libre'], ...source.triads.map(t => [t, spell(t)])]);
  $('pitches').replaceChildren(...[...source.pitches].map(p => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.pitch = p;
    button.textContent = note(p);
    button.setAttribute('aria-pressed', false);
    button.onclick = () => {
      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
      dirty();
    };
    return button;
  }));
}

function controls() {
  $('length').hidden = $('mode').value !== 'exact';
  $('semitone').disabled = $('mode').value === 'direct';
  $('orientation').disabled = !$('pair').value;
}

function dirty() {
  requestId++;
  controls();
  showStatus('Pulsa Buscar caminos para aplicar los cambios.');
}

async function findRoutes() {
  const id = ++requestId;
  const settings = {
    from: index($('from').value, Number($('fromKey').value)),
    to: index($('to').value, Number($('toKey').value)),
    mode: $('mode').value === 'exact' ? $('steps').value : $('mode').value,
    pitches: [...$('pitches').querySelectorAll('[aria-pressed=true]')].map(b => b.dataset.pitch).join(''),
    triad: $('triad').value, fixed: $('fixed').checked, semitone: $('semitone').checked,
    [$('orientation').checked ? 'keep' : 'pair']: $('pair').value
  };
  showStatus('Buscando…');
  try {
    const response = await fetch('/routes?settings=' + encodeURIComponent(JSON.stringify(settings)));
    const data = await response.json();
    if (id !== requestId) return;
    if (data.error) {
      showStatus(data.error + (current() ? ' Sigue activa la ruta anterior.' : ''), true);
      return;
    }
    silence();
    previous = null;
    routes = data.routes;
    route = step = 0;
    draw();
    showStatus(routes.length === 1 ? 'Un camino disponible.' : routes.length + ' caminos. Usa ↑ y ↓ para compararlos.');
  } catch {
    if (id === requestId) showStatus('No se pudo consultar el laboratorio. Comprueba el servidor local.', true);
  }
}

// Fixed WHITE D reference, clockwise from the middle bottom cell.
const cells = [[1,4],[0,4],[0,3],[0,2],[0,1],[0,0],[1,0],[2,0],[2,1],[2,2],[2,3],[2,4]];
function point(p) {
  const [col, row] = cells[(names.indexOf(p) + 10) % 12];
  return [16 + 34 * col, 16 + 31 * row];
}

function diagram(node, prev, next) {
  const links = node.pairs.map(([a, b]) => {
    const [x, y] = point(a);
    const [u, v] = point(b);
    return '<line x1="' + x + '" y1="' + y + '" x2="' + u + '" y2="' + v + '" stroke="#c05a45" stroke-width="2.4"/>';
  });
  const dots = [...names].map(p => {
    const [x, y] = point(p);
    const occupied = node.pitches.includes(p);
    const classes = [];
    if (occupied && prev && !prev.pitches.includes(p)) classes.push('new');
    if (occupied && next && !next.pitches.includes(p)) classes.push('old');
    if (node.pitches[0] === p) classes.push('center');
    return '<g transform="translate(' + x + ' ' + y + ')" class="' + classes.join(' ') + '" data-note="' + p + '">' +
      (occupied ? '<circle r="13" fill="' + (node.pairs.some(pair => pair.includes(p)) ? '#f5dcad' : '#dfe9e2') +
        '"/><text y="1">' + note(p) + '</text>' : '<circle r="2.6" fill="#becbc2"/>') + '</g>';
  });
  return '<svg viewBox="0 0 100 156" aria-hidden="true">' + [...links, ...dots].join('') + '</svg>';
}

function draw() {
  const path = routes[route].map(i => nodes[i]);
  const node = path[step];
  $('summary').hidden = false;
  const shared = field => [...path[0][field]].filter(p => path.every(n => n[field].includes(p)));
  const triads = shared('triads').map(t => spell(t, '')).join(' · ');
  const oriented = shared('pairs').map(pair => spell(pair, '–')).join(' · ');
  $('held').innerHTML = '<span>Notas</span><b>' + (spell(shared('pitches')) || '—') +
    '</b><span>Tríadas</span><b>' + (triads || '—') + '</b><span>Tritonos</span><b>' + (oriented || '—') + '</b>';
  let travel = 0;
  let flips = 0;
  for (const [i, next] of path.slice(1).entries()) {
    const delta = Math.abs(path[i].center - next.center);
    travel += Math.min(delta, 12 - delta);
    flips += next.pairs.filter(p => path[i].pairs.includes([...p].reverse().join(''))).length;
  }
  $('travel').textContent = 'Centro · ' + travel + ' semitonos ↔ Inversiones · ' + flips;
  $('frames').replaceChildren(...path.map((n, i) => {
    const button = document.createElement('button');
    button.className = 'frame';
    button.setAttribute('aria-current', i === step ? 'step' : 'false');
    button.innerHTML = '<strong>' + title(n) + '</strong>' + diagram(n, path[i - 1], path[i + 1]) +
      '<small>' + n.pairs.map(p => spell(p, '–')).join(' · ') + '</small>';
    button.onclick = () => go(i);
    return button;
  }));
  const frame = $('frames').children[step];
  $('frames').scrollLeft += frame.getBoundingClientRect().left - $('frames').getBoundingClientRect().left -
    ($('frames').clientWidth - frame.offsetWidth) / 2;
  const before = path[step - 1];
  if (before) {
    const delta = (a, b) => spell([...a.pitches].filter(p => !b.pitches.includes(p)));
    const reversed = node.pairs.filter(p => before.pairs.includes([...p].reverse().join('')));
    $('change').innerHTML = '<span class="out">Sale ' + delta(before, node) + '</span><span class="in">Entra ' +
      delta(node, before) + '</span>' + (reversed.length ? 'Inversión · ' + reversed.map(p => spell(p, '–')).join(', ') : '');
  } else {
    $('change').textContent = 'Rojo · sale   /   Verde · entra   /   Línea · tritono';
  }
  $('route').textContent = 'Ruta ' + (route + 1) + ' / ' + routes.length;
  $('position').textContent = 'Escala ' + (step + 1) + ' / ' + path.length;
  $('up').disabled = $('down').disabled = routes.length < 2;
  $('back').disabled = step === 0;
  $('next').disabled = step === path.length - 1;
  $('active').textContent = title(node) + '  /  KEY ' + node.key;
  for (const { element, column, size } of pads.values()) {
    const text = spell(tones(chord(node, column, size)));
    element.querySelector('span').textContent = text;
    element.setAttribute('aria-label', element.dataset.key + ' · ' + text);
  }
  keyboard.move(node, $('follow').value === 'degree');
  reflect();
}

function reflect() {
  const groups = [...keyboard.groups.values()];
  const lit = new Set(groups.flatMap(g => g.midi.map(n => names[n % 12])));
  for (const [key, pad] of pads) {
    const matching = groups.filter(g => g.key === key);
    pad.element.classList.toggle('pressed', matching.some(g => g.held));
    pad.element.classList.toggle('latched', matching.some(g => !g.held));
  }
  for (const dot of $('frames').querySelectorAll('[aria-current=step] [data-note]')) {
    dot.classList.toggle('hit', lit.has(dot.dataset.note));
  }
  $('pedal').setAttribute('aria-pressed', keyboard.pedal);
  previous = groups.at(-1) || previous;
  if (!previous || !current()) {
    $('last').textContent = 'Toca una tecla';
    $('distances').textContent = $('means').textContent = '—';
    return;
  }
  const info = inspect(current(), previous.midi);
  const degree = info.root < 0 ? 'Fuera de la pila actual' : 'Grado ' + degrees[(info.root + 3) % 7];
  $('last').innerHTML = '<strong>' + spell(info.tones) + '</strong><span class="caption">' +
    degree + (info.intervals.length ? ' · ' + info.intervals.join('+') : '') + '</span>';
  const labels = ['Aritm.', 'Geom.', 'Armón.'];
  $('distances').innerHTML = info.distances?.map(([a,b], i) =>
    spell(current().pairs[i], '–') + ' · ' + a + ' + ' + b + ' = <b>' + (a+b) + '</b>').join('<br>') ?? '—';
  $('means').innerHTML = info.means?.map((value, i) => '<div><strong>' +
    value.toFixed(2).replace('.', ',') + '</strong><span class="caption">' + labels[i] + '</span></div>').join('') ?? '—';
}

function unlock() {
  try { synth.unlock(); return true; }
  catch { showStatus('El navegador no ha podido activar el audio.', true); return false; }
}

function stopPreview() {
  clearTimeout(preview);
  preview = null;
  keyboard.release('preview', true);
  $('listen').textContent = '▶ Escuchar ruta';
  $('listen').setAttribute('aria-pressed', false);
}

function silence() {
  stopPreview();
  keyboard.clear();
  reflect();
}

function go(newStep, newRoute = route) {
  if (!routes.length) return;
  stopPreview();
  route = (newRoute + routes.length) % routes.length;
  step = Math.max(0, Math.min(newStep, routes[route].length - 1));
  draw();
}

function playRoute() {
  if (!current() || !unlock()) return;
  if (preview !== null) { stopPreview(); reflect(); return; }
  silence();
  $('listen').textContent = '■ Parar ruta';
  $('listen').setAttribute('aria-pressed', true);
  // Play all seven pitches from low to high in the same chromatic window.
  let i = 0;
  let notes;
  function tick() {
    keyboard.release('preview', true);
    if (i >= routes[route].length * 7) { stopPreview(); reflect(); return; }
    if (i % 7 === 0) {
      step = i / 7;
      draw();
      notes = [...current().pitches].map((p, index) => {
        const column = (index + 3) % 7;
        const midi = chord(current(), column, 1)[0];
        const octave = (60 + names.indexOf(p) - midi) / 12;
        return { column, key: rows[0][column], size: 1, octave, pitch: names.indexOf(p) };
      }).sort((a,b) => a.pitch - b.pitch);
    }
    const spec = notes[i % 7];
    keyboard.press('preview', { ...spec, octave: spec.octave + Number($('octave').value) }, current());
    reflect();
    i++;
    preview = setTimeout(tick, i % 7 ? 230 : 530);
  }
  tick();
}

function press(id, key, high) {
  if (!current() || !unlock()) return;
  if (preview !== null) stopPreview();
  const { column, size } = pads.get(key);
  keyboard.press(id, { column, size, key, octave: Number($('octave').value) + Number(high) }, current());
  reflect();
}

function makeKeys() {
  const labels = ['Notas', 'Tríadas', 'Tétradas'];
  for (const text of ['', ...degrees]) {
    const cell = document.createElement('span');
    cell.className = 'degree' + (text === '0' ? ' zero' : '');
    cell.textContent = text;
    $('keyboard').append(cell);
  }
  for (const [row, letters] of rows.entries()) {
    const caption = document.createElement('span');
    caption.className = 'row-label';
    caption.textContent = labels[row];
    $('keyboard').append(caption);
    for (const [column, key] of [...letters].entries()) {
      const element = document.createElement('button');
      element.className = column === 3 ? 'pad zero' : 'pad';
      element.dataset.key = key;
      element.innerHTML = '<b>' + key + '</b><span></span>';
      pads.set(key, { column, size: [1,3,4][row], element });
      element.onpointerdown = e => {
        if (e.button !== 0) return;
        e.preventDefault();
        document.activeElement?.blur();
        element.setPointerCapture(e.pointerId);
        press(key + ':' + e.pointerId, key, e.shiftKey);
      };
      element.onlostpointercapture = e => {
        keyboard.release(key + ':' + e.pointerId);
        reflect();
      };
      element.oncontextmenu = e => e.preventDefault();
      element.onclick = e => {
        if (e.detail !== 0) return;
        press('activate', key, false);
        setTimeout(() => { keyboard.release('activate'); reflect(); }, 420);
      };
      $('keyboard').append(element);
    }
  }
}

function bind() {
  $('config').onchange = e => {
    if (['from','fromKey'].includes(e.target.id)) originOptions();
    dirty();
  };
  $('config').onsubmit = e => { e.preventDefault(); findRoutes(); };
  $('next').onclick = () => go(step + 1);
  $('back').onclick = () => go(step - 1);
  $('up').onclick = () => go(step, route - 1);
  $('down').onclick = () => go(step, route + 1);
  $('listen').onclick = playRoute;
  $('stop').onclick = silence;
  $('follow').onchange = () => {
    if (current() && preview === null) {
      keyboard.move(current(), $('follow').value === 'degree');
      reflect();
    }
  };
  $('tone').onchange = e => { synth.tone = e.target.value; };
  $('volume').onpointerup = e => e.target.blur();
  $('volume').oninput = e => synth.setVolume(Number(e.target.value) / 100);
  $('pedal').onclick = () => { keyboard.sustain(!keyboard.pedal); reflect(); };
  document.addEventListener('change', e => {
    if (e.target.matches('select')) e.target.blur();
  });
  document.addEventListener('click', e => {
    if (e.detail > 0) e.target.closest('button')?.blur();
  });
  let spaceDown = false;
  window.addEventListener('keydown', e => {
    if (e.code === 'Escape') { silence(); document.activeElement.blur(); return; }
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches?.('input,select')) return;
    const key = e.code.startsWith('Key') ? e.code.slice(3) : '';
    const actions = {
      ArrowRight: () => go(step + 1), ArrowLeft: () => go(step - 1),
      ArrowDown: () => go(step, route + 1), ArrowUp: () => go(step, route - 1),
      Space: () => { spaceDown = !keyboard.pedal; keyboard.sustain(true); reflect(); }
    };
    if (e.code === 'Space' && e.target.matches?.('button')) return;
    if (!pads.has(key) && !actions[e.code]) return;
    e.preventDefault();
    if (e.repeat) return;
    if (pads.has(key)) press(key, key, e.shiftKey);
    else actions[e.code]();
  });
  window.addEventListener('keyup', e => {
    if (e.code === 'Space' && spaceDown) { spaceDown = false; keyboard.sustain(false); }
    if (e.code.startsWith('Key')) keyboard.release(e.code.slice(3));
    reflect();
  });
  window.addEventListener('blur', silence);
  document.addEventListener('visibilitychange', () => { if (document.hidden) silence(); });
}

async function start() {
  nodes = await (await fetch('/nodes')).json();
  const families = [...new Set(nodes.map(n => n.family))].map(f => [f, f]);
  const keys = Array.from({length: 12}, (_, k) => [k, note(names[(k+2)%12]) + ' · ' + k]);
  options('from', families, 'WHITE');
  options('to', families, 'GREEN');
  options('fromKey', keys, 0);
  options('toKey', keys, 3);
  options('steps', [1,2,3,4,5,6].map(i => [i,i]), 2);
  originOptions();
  controls();
  makeKeys();
  bind();
  await findRoutes();
}
start().catch(() => showStatus('No se pudo cargar el catálogo. Vuelve a abrir el laboratorio.', true));
