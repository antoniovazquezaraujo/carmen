import { degrees, names, note, spell } from './instrument.mjs';
import { parts, pattern, play } from './autopilot.mjs';

const $ = id => document.getElementById(id);
const pitch = n => names[n % 12];
const pitches = midi => spell(midi.map(pitch).join(''));

export function createPilot({ synth, unlock, title, diagram }) {
  const programs = new Map();
  let orders = [];
  let path, columns, cancel;
  const program = $('program');
  const status = $('pilotStatus');

  function showStep(step) {
    const node = path[step];
    const { triad, others } = parts(node, columns[step]);
    program.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const row = program.children[step];
    row.setAttribute('aria-current', 'step');
    if (cancel) {
      const offset = row.offsetTop - program.scrollTop;
      if (offset < 0 || offset + row.offsetHeight > program.clientHeight) program.scrollTop = row.offsetTop;
    }
    $('pilotPosition').textContent = 'Paso ' + (step + 1) + ' / ' + path.length;
    $('pilotTitle').textContent = title(node) + ' · Grado ' + degrees[columns[step]];
    $('pilotFrame').innerHTML = diagram(node);
    $('oddNotes').textContent = pitches(triad);
    $('evenNotes').textContent = pitches(others);
    $('melody').textContent = '–';
    $('barNumber').textContent = '4/4';
  }

  function onBeat({ step, bar, beat, midi }) {
    if (!beat && !bar) showStep(step);
    $('beats').querySelector('.playing')?.classList.remove('playing');
    $('beats').children[beat].classList.add('playing');
    $('pilotFrame').querySelector('.hit')?.classList.remove('hit');
    $('pilotFrame').querySelector('[data-note="' + pitch(midi) + '"]').classList.add('hit');
    $('melody').textContent = note(pitch(midi));
    $('barNumber').textContent = 'Compás ' + (bar + 1) + ' / ' + $('bars').value;
  }

  function setPlaying(active) {
    $('octave').disabled = program.disabled = $('pilotSettings').disabled = $('shuffle').disabled = active;
    $('runPilot').innerHTML = (active ? '■ Detener' : '▶ Reproducir') + ' <kbd>Espacio</kbd>';
    status.textContent = active ? 'Detén la reproducción para editar los pasos.' : 'Vuelve a reproducir para oír la misma variación.';
  }

  function stop() {
    if (!cancel) return;
    cancel();
    finish();
  }

  function finish() {
    cancel = null;
    setPlaying(false);
    $('beats').querySelector('.playing')?.classList.remove('playing');
    $('pilotFrame').querySelector('.hit')?.classList.remove('hit');
    $('melody').textContent = '–';
    $('barNumber').textContent = '4/4';
  }

  function toggle() {
    if (cancel) return stop();
    if (!unlock()) {
      status.textContent = 'El navegador no ha podido activar el audio.';
      return;
    }
    const steps = path.map((node, i) => ({
      ...parts(node, columns[i], Number($('octave').value)),
      order: (orders[i] ??= pattern(8)).slice(0, 4 * Number($('bars').value))
    }));
    setPlaying(true);
    cancel = play(synth, steps, {
      bpm: Number($('bpm').value), loop: $('loop').checked,
      backing: $('backing').checked, onBeat, onEnd: finish
    });
  }

  function load(nodes, ids, history) {
    path = ids.map(id => nodes[id]);
    const key = history ? 'history' : ids.join(',');
    const saved = programs.get(key);
    columns = ids.map((id, i) => saved?.ids[i] === id ? saved.columns[i] : 3);
    programs.set(key, { ids, columns });
    program.replaceChildren();
    path.forEach((node, i) => {
      const row = document.createElement('label');
      const select = document.createElement('select');
      for (const [col, degree] of degrees.entries()) {
        select.add(new Option(degree + '  ·  ' + pitches(parts(node, col).triad), col));
      }
      select.value = columns[i];
      select.onchange = () => {
        columns[i] = Number(select.value);
        showStep(i);
      };
      row.append((i + 1) + '   ' + title(node), select);
      program.append(row);
    });
    program.scrollTop = 0;
    showStep(0);
  }

  function open(nodes, routes, route, trail, free) {
    const menu = $('pilotPath');
    menu.replaceChildren();
    routes.forEach((ids, i) => menu.add(new Option('Ruta ' + (i + 1) + ' · ' + ids.length + (ids.length === 1 ? ' escala' : ' escalas'), i)));
    if (trail) menu.add(new Option('Historial libre · ' + trail.length, 'history'));
    menu.value = free ? 'history' : route;
    menu.onchange = () => {
      const history = menu.value === 'history';
      load(nodes, history ? trail : routes[menu.value], history);
    };
    menu.onchange();
  }

  $('bpm').oninput = () => { $('tempo').value = $('bpm').value; };
  $('runPilot').onclick = toggle;
  $('shuffle').onclick = () => {
    orders = [];
    status.textContent = 'Nueva variación lista para reproducir.';
  };
  return { open, stop, toggle };
}
