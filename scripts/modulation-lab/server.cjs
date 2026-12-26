const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { graph, search, paths, matches } = require('../research-graph.cjs');

const { classify } = require('../research-transitions.cjs');
const nodes = graph();
const browserNodes = nodes.map(node => ({
  ...node,
  edges: node.edges.map(e => ({ ...e, transition: classify(node, nodes[e.to], e) }))
}));

function plan({ from, to, mode = 'shortest', keep, pair, triad, pitches = '', semitone, fixed }) {
  const origin = nodes[from];
  if (!Number.isInteger(from) || !Number.isInteger(to) || !origin || !nodes[to] ||
      !['direct', 'shortest', '1', '2', '3', '4', '5', '6'].includes(mode) ||
      typeof pitches !== 'string' || pitches.length > 7) throw Error('Invalid settings');
  const valid = nodes.map(n => matches(n, { keep, pair, triad }) &&
    (!fixed || n.center === origin.center) && [...pitches].every(p => n.pitches.includes(p)));
  if (!valid[from] || !valid[to]) return { error: 'El origen o el destino no contiene todo lo que pides conservar.' };
  if (mode === 'direct') return { routes: [from === to ? [from] : [from, to]] };

  const allowed = nodes.map(n => ({ ...n, edges: n.edges.filter(e => valid[e.to] && (!semitone || e.step === 1)) }));
  // The graph is undirected. Distances from the target also bound the exact-length search.
  const reverse = search(allowed, to);
  const minimum = reverse[from].distance;
  if (minimum === null) return { error: 'No hay conexión con esos filtros. Prueba a liberar una restricción.' };
  if (mode === 'shortest') return { routes: paths(search(allowed, from), to) };
  const routes = [];
  function visit(route, left) {
    const current = route.at(-1);
    if (current === to) {
      if (!left) routes.push(route);
      return;
    }
    if (reverse[current].distance > left) return;
    for (const { to: next } of allowed[current].edges) {
      if (!route.includes(next)) visit([...route, next], left - 1);
    }
  }
  visit([from], Number(mode));
  return routes.length ? { routes } : { error: 'Sin ruta de esa longitud sin repetir escalas. Mínimo de pasos · ' + minimum };
}

const files = {
  '/': ['index.html', 'text/html'],
  '/lab.css': ['lab.css', 'text/css'],
  '/explore.mjs': ['explore.mjs', 'text/javascript'],
  '/autopilot.mjs': ['autopilot.mjs', 'text/javascript'],
  '/pilot-panel.mjs': ['pilot-panel.mjs', 'text/javascript'],
  '/main.mjs': ['main.mjs', 'text/javascript'],
  '/instrument.mjs': ['instrument.mjs', 'text/javascript'],
  '/manrope.woff2': ['../../src/fonts/manrope-latin-wght-normal.woff2', 'font/woff2'],
  '/fraunces.woff2': ['../../src/fonts/fraunces-latin-standard-normal.woff2', 'font/woff2']
};

function serve(request, response) {
  function send(status, type, content) {
    response.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    response.end(content);
  }
  let url;
  try { url = new URL(request.url, 'http://localhost'); }
  catch { return send(400, 'text/plain', 'Bad URL'); }
  if (url.pathname === '/nodes') return send(200, 'application/json', JSON.stringify(browserNodes));
  if (url.pathname === '/routes') {
    try {
      const result = plan(JSON.parse(url.searchParams.get('settings')));
      return send(200, 'application/json', JSON.stringify(result));
    } catch {
      return send(400, 'application/json', JSON.stringify({ error: 'Ajustes no válidos.' }));
    }
  }
  if (!Object.hasOwn(files, url.pathname)) return send(404, 'text/plain', 'Not found');
  const [file, type] = files[url.pathname];
  fs.readFile(path.join(__dirname, file), (error, data) => {
    if (error) return send(500, 'text/plain', 'File unavailable');
    send(200, type, data);
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 4401;
  http.createServer(serve).listen(port, '127.0.0.1', () => {
    console.log('Carmen · Modulation lab · http://127.0.0.1:' + port + '/');
  });
}
module.exports = { plan, nodes, browserNodes, serve };
