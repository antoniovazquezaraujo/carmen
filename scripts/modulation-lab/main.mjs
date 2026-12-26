import { names, note, spell, rows, degrees, chord, inspect, Keyboard, synthesizer } from './instrument.mjs';
import { createPilot } from './pilot-panel.mjs';
import { Explorer, effects, relax } from './explore.mjs';

const $ = id => document.getElementById(id);
const synth = synthesizer();
const keyboard = new Keyboard(synth.start);
const pads = new Map();
const tones = midi => midi.map(n => names[n % 12]).join('');
const index = (family, key) => nodes.findIndex(n => n.family === family && n.key === key);
const title = node => node.family + ' · ' + note(names[node.center]);
const current = () => nodes[free ? explorer.active : routes[route]?.[step]];
const showStatus = (text, error = false) => {
  $('status').classList.toggle('error', error);
  $('status').textContent = text;
};

const pilot = createPilot({ synth, unlock, title, diagram });
const piloting = () => !$('pilotPanel').hidden;

function openPilot() {
  if (piloting()) return;
  silence();
  requestId++;
  document.querySelector('main').hidden = true;
  $('pilotPanel').hidden = false;
  $('pilot').setAttribute('aria-pressed', true);
  $(free ? 'free' : 'planned').setAttribute('aria-pressed', false);
  pilot.open(nodes, routes, route, explorer?.trail, free);
}

let nodes = [];
let routes = [];
let route = 0;
let step = 0;
let preview = null;
let previous = null;
let requestId = 0;

let explorer = null;
let free = false;
let savedPlan;
let savedStatus;
const selectedPitches = () => [...$('pitches').querySelectorAll('[aria-pressed=true]')].map(b => b.dataset.pitch).join('');

function readFilters() {
  return {
    pair: $('pair').value, ordered: $('orientation').checked,
    triad: $('triad').value, fixed: $('fixed').checked, pitches: selectedPitches(),
    semitone: $('semitone').checked, effect: $('effect').value,
    orientation: $('order').value, out: $('out').value
  };
}

function fillOrigin(id, filters) {
  $('from').value = nodes[id].family;
  $('fromKey').value = nodes[id].key;
  originOptions();
  $('pair').value = filters.pair || '';
  $('orientation').checked = filters.ordered ?? true;
  $('triad').value = filters.triad || '';
  $('fixed').checked = Boolean(filters.fixed);
  $('semitone').checked = Boolean(filters.semitone);
  $('effect').value = filters.effect || '';
  $('order').value = filters.orientation || '';
  $('out').value = filters.out || '';
  for (const b of $('pitches').children) {
    b.setAttribute('aria-pressed', Boolean(filters.pitches?.includes(b.dataset.pitch)));
  }
  controls();
}

function switchMode(open) {
  if (piloting()) {
    pilot.stop();
    $('pilotPanel').hidden = true;
    document.querySelector('main').hidden = false;
    $('pilot').setAttribute('aria-pressed', false);
    $(free ? 'free' : 'planned').setAttribute('aria-pressed', true);
  }
  if (free === open || !current()) return;
  stopPreview();
  requestId++;
  if (open) {
    savedPlan = { origin: index($('from').value, Number($('fromKey').value)), filters: readFilters() };
    savedStatus = { text: $('status').textContent, error: $('status').classList.contains('error') };
    explorer ??= new Explorer(nodes, routes[route][step]);
  }
  free = open;
  document.body.classList.toggle('exploring', free);
  $('planned').setAttribute('aria-pressed', !free);
  $('free').setAttribute('aria-pressed', free);
  for (const id of ['destination','procedure','search','itinerary']) $(id).hidden = free;
  for (const id of ['operation','direction','outgoing','clear','explore']) $(id).hidden = !free;
  $('configTitle').textContent = free ? 'Explorar salidas' : 'Configurar ruta';
  if (free) {
    const link = document.createElement('a');
    link.href = '#explore';
    link.className = 'caption';
    link.textContent = 'Ver salidas ↑';
    $('configTitle').append(link);
  }
  $('hint').textContent = free ? '↑ ↓ probar · → aceptar · ← volver' : '← → paso · ↑ ↓ ruta';
  if (free) {
    fillOrigin(explorer.origin, explorer.filters);
    drawFree();
  } else {
    fillOrigin(savedPlan.origin, savedPlan.filters);
    showStatus(savedStatus.text, savedStatus.error);
    draw();
  }
}

function navigate(action, offset) {
  stopPreview();
  if (action === 'choose') explorer.choose(offset);
  if (action === 'here') explorer.testing = false;
  if (action === 'accept' || action === 'back' || action === 'reset') {
    if (action === 'accept') explorer.accept();
    if (action === 'back') explorer.back();
    if (action === 'reset') explorer.reset(explorer.origin);
    fillOrigin(explorer.origin, explorer.filters);
  }
  drawFree();
}

const filterNames = {
  effect: 'operación', orientation: 'orientación', out: 'nota que sale',
  pair: 'tritono', ordered: 'orden del tritono elegido', triad: 'tríada',
  pitches: 'notas fijas', semitone: 'solo semitonos', fixed: 'centro fijo'
};

function freeFrame(id, node, prev, next, active, caption) {
  const button = $(id);
  button.setAttribute('aria-current', active ? 'step' : 'false');
  button.disabled = !node;
  if (!node) { button.textContent = 'Sin destino'; return; }
  button.innerHTML = '<span class="caption">' + caption + '</span><strong>' + title(node) +
    '</strong>' + diagram(node, prev, next) + '<small>' + node.pairs.map(p => spell(p, '–')).join(' · ') + '</small>';
}

function drawFree() {
  const { origin, choices, selected, testing, history, trail } = explorer;
  const source = nodes[origin];
  const target = selected && nodes[selected.to];
  const position = choices.indexOf(selected);
  $('choiceCount').textContent = 'Salida ' + (position + 1) + ' / ' + choices.length;
  $('undo').disabled = !history.length && !testing;
  $('prevChoice').disabled = $('nextChoice').disabled = !selected;
  $('accept').disabled = $('audition').disabled = !selected;
  $('restart').disabled = !history.length;
  freeFrame('here', source, null, target, !testing, 'Actual');
  freeFrame('there', target, source, null, testing, 'Destino');
  $('choices').replaceChildren(...choices.map((edge, i) => {
    const button = document.createElement('button');
    const m = edge.transition;
    button.setAttribute('aria-pressed', edge === selected);
    button.innerHTML = '<strong>' + title(nodes[edge.to]) + '</strong><span>' +
      note(edge.out) + ' → ' + note(edge.incoming) + '</span><span>' +
      effects[m.effect] + (m.reversed.length ? ' + inv.' : '') + '</span>';
    button.onclick = () => navigate('choose', i - position);
    return button;
  }));
  if (selected) {
    const m = selected.transition;
    const changes = [['Mantiene',m.kept],['Invierte',m.reversed],['Elimina',m.removed],['Añade',m.added]]
      .filter(([,pairs]) => pairs.length)
      .map(([verb, pairs]) => verb + ' ' + pairs.map(pair => spell(pair,'–')).join(', '));
    $('changes').innerHTML = changes.join(' · ') + '<small>Tríadas comunes · ' +
      m.triads.map(t => spell(t, '')).join(' · ') + '</small>';
    showStatus(testing ? 'Prueba en el teclado. Pulsa → para aceptar o Esc para cancelar.' : 'Elige una salida para probarla. Pulsa → para confirmarla.');
  } else {
    const hint = relax(source.edges, explorer.filters).map(k => filterNames[k]).join(' y ');
    const empty = document.createElement('p');
    empty.textContent = 'Sin salidas compatibles. Prueba a liberar estos filtros · ' + hint + '.';
    $('choices').append(empty);
    $('changes').textContent = 'Sigues en ' + title(source);
    showStatus('No hay salidas con esta combinación.', true);
  }
  $('trail').textContent = trail.map(i => title(nodes[i])).join(' → ');
  $('trail').scrollLeft = $('trail').scrollWidth;
  showSummary(trail.map(i => nodes[i]));
  drawKeyboard(current(), testing ? 'Prueba · ' : 'Actual · ');
}

function bindExplorer() {
  $('planned').onclick = () => switchMode(false);
  $('free').onclick = () => switchMode(true);
  $('prevChoice').onclick = () => navigate('choose', -1);
  $('nextChoice').onclick = () => navigate('choose', 1);
  $('here').onclick = () => navigate('here');
  $('there').onclick = () => navigate('choose', 0);
  $('accept').onclick = () => navigate('accept');
  $('undo').onclick = () => navigate('back');
  $('restart').onclick = () => navigate('reset');
  $('clear').onclick = () => {
    fillOrigin(explorer.origin, {});
    dirty();
  };
  $('audition').onclick = () => {
    if (preview === null) navigate('choose', 0);
    playRoute();
  };
}

function options(id, entries, value) {
  $(id).replaceChildren(...entries.map(([key, text]) => new Option(text, key)));
  if (value !== undefined) $(id).value = String(value);
}

function originOptions() {
  const source = nodes[index($('from').value, Number($('fromKey').value))];
  options('out', [['', 'Cualquiera'], ...[...source.pitches].map(p => [p, note(p)])]);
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
  $('length').hidden = free || $('mode').value !== 'exact';
  $('semitone').disabled = !free && $('mode').value === 'direct';
  $('orientation').disabled = !$('pair').value;
}

function dirty() {
  requestId++;
  controls();
  if (free) {
    stopPreview();
    explorer.filter(readFilters());
    drawFree();
    return;
  }
  showStatus('Pulsa Buscar caminos para aplicar los cambios.');
}

async function findRoutes() {
  const id = ++requestId;
  const settings = {
    from: index($('from').value, Number($('fromKey').value)),
    to: index($('to').value, Number($('toKey').value)),
    mode: $('mode').value === 'exact' ? $('steps').value : $('mode').value,
    pitches: selectedPitches(),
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
    $('pilot').disabled = $('planned').disabled = $('free').disabled = false;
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

function showSummary(path) {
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
}

function draw() {
  const path = routes[route].map(i => nodes[i]);
  const node = path[step];
  showSummary(path);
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
  drawKeyboard(node);
}

function drawKeyboard(node, prefix = '') {
  $('active').textContent = prefix + title(node) + '  /  KEY ' + node.key;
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
  for (const dot of $(free ? 'explore' : 'frames').querySelectorAll('[aria-current=step] [data-note]')) {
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
  $('audition').textContent = '▶ Escuchar';
  $('listen').textContent = '▶ Escuchar ruta';
  $('listen').setAttribute('aria-pressed', false);
}

function silence() {
  pilot.stop();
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
  if (free) {
    $('audition').textContent = '■ Parar';
  } else {
    silence();
    $('listen').textContent = '■ Parar ruta';
    $('listen').setAttribute('aria-pressed', true);
  }
  const length = free ? 1 : routes[route].length;
  // Play all seven pitches from low to high in the same chromatic window.
  let i = 0;
  let notes;
  function tick() {
    keyboard.release('preview', true);
    if (i >= length * 7) { stopPreview(); reflect(); return; }
    if (i % 7 === 0) {
      if (!free) {
        step = i / 7;
        draw();
      }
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
  bindExplorer();
  $('pilot').onclick = openPilot;
  $('config').onchange = e => {
    if (['from','fromKey'].includes(e.target.id)) {
      if (free) {
        explorer.reset(index($('from').value, Number($('fromKey').value)));
        fillOrigin(explorer.origin, explorer.filters);
      } else originOptions();
    }
    if (e.target.type === 'checkbox') e.target.blur();
    dirty();
  };
  $('config').onsubmit = e => { e.preventDefault(); if (!free) findRoutes(); };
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
    if (e.code === 'Escape') {
      silence();
      if (free && !piloting()) navigate('here');
      document.activeElement.blur();
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches?.('input,select')) return;
    if (piloting()) {
      if (e.code === 'Space' && !e.target.matches?.('button')) {
        e.preventDefault();
        if (!e.repeat) pilot.toggle();
      }
      return;
    }
    const key = e.code.startsWith('Key') ? e.code.slice(3) : '';
    const actions = {
      ArrowRight: () => free ? navigate('accept') : go(step + 1),
      ArrowLeft: () => free ? navigate('back') : go(step - 1),
      ArrowDown: () => free ? navigate('choose', 1) : go(step, route + 1),
      ArrowUp: () => free ? navigate('choose', -1) : go(step, route - 1),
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
