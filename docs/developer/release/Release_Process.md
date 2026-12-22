# 🚀 Proceso de release y despliegue (Carmen)

Este documento describe los procesos automatizados del repositorio para publicar la **documentación de usuario** y las **versiones** de la aplicación.

---

## 0. Modelo de ramas

- **`develop`** — rama de integración (por defecto y protegida). Todo entra por PR (`feature/...`, `fix/...`); nunca se commitea directamente.
- **`main`** — rama estable; refleja lo publicado. También protegida.
- **`gh-pages`** — rama generada automáticamente con la documentación de usuario publicada. No se toca a mano.

El CI (`.github/workflows/ci.yml`) corre en pushes y PRs a `develop`/`main`:
tests → cobertura (con umbral) → build.

---

## 1. Publicación de la documentación de usuario

La documentación pública (`docs/user/`) se publica sola con `.github/workflows/deploy-pages.yml`.

**¿Qué tienes que hacer?** Nada. Cada push a `develop` que toque `docs/user/**` copia esa carpeta a la rama `gh-pages`, y GitHub Pages sirve:

👉 <https://antoniovazquezaraujo.github.io/carmen/>

(La fuente de Pages está configurada a la rama `gh-pages`, raíz `/`.)

### Publicación de la aplicación web

Angular empaqueta las fuentes de `src/fonts/` en `media/` y copia sus licencias OFL desde `src/assets/fonts/`. Proceden de `@fontsource-variable/manrope` y `@fontsource-variable/fraunces` 5.3.2. Para actualizarlas, conserva los subconjuntos de `wght.css` (Manrope) y `standard.css` (Fraunces, con tamaño óptico), sus rangos Unicode y las rutas relativas de `fonts.css`. Comprueba que el ZIP incluye los WOFF2 en `media/` y las licencias en `assets/fonts/`.

`.github/workflows/deploy-web-app.yml` compila la app con `--base-href ./` y la publica en:

👉 <https://antoniovazquezaraujo.github.io/carmen/app/>

Se dispara al empujar un tag `v*` o manualmente con `workflow_dispatch`. El workflow reconstruye el sitio completo: documentación en la raíz y app en `/app/`. El workflow de documentación conserva la última app publicada cuando solo cambian los docs.

---

## 2. Publicación de una versión de la aplicación

El workflow `.github/workflows/release.yml` se dispara al empujar un tag que empiece por `v` (o manualmente con `workflow_dispatch`).

### Pasos para sacar una versión

**Paso 1: Asegura que `develop` está estable y verde**
```bash
npm test && npm run build
```

**Paso 2: Prepara la release en una rama `release/vX.Y.Z`**
```bash
git checkout develop && git pull origin develop
git checkout -b release/vX.Y.Z
# mueve [Unreleased] a [X.Y.Z] con fecha, actualiza la versión raíz (cabecera)
# y las versiones de los paquetes si aplica
npm test && npm run build
```
Abre un PR a `develop` y mergea con CI en verde.

**Paso 3: Integra `develop` en `main` con un PR**
```bash
# desde GitHub: PR develop -> main, CI en verde, merge
git checkout main && git pull origin main
```

**Paso 4: Crea y sube el tag** (¡obligatorio que empiece por `v` minúscula!)
```bash
git tag -a vX.Y.Z -m "Carmen vX.Y.Z"
git push origin vX.Y.Z
```

### ¿Qué ocurre entonces?
1. GitHub crea una **Release** oficial con el **changelog automático** (notas generadas desde los commits/PRs).
2. Compila la app (`npm ci` → tests → `ng build --base-href ./`).
3. Empaqueta `dist/carmen/browser` en `carmen-web.zip` y lo adjunta a la Release.

---

## 3. Versionado

- [SemVer](https://semver.org/lang/es/): `vMAJOR.MINOR.PATCH` y pre-releases (`v0.2.0-beta.1`).
- El `CHANGELOG.md` sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).
- Todo cambio visible para el usuario debe quedar anotado en el changelog antes del release.

---

## 4. Publicación de los paquetes npm del CLI

Los paquetes `carmen-core` y `carmen-cli` son publicables, pero la publicación es un paso manual (requiere sesión de npm con 2FA y permisos de publicación).

**Paso 1: Versiones y verificación**
```bash
# Misma versión en packages/core/package.json y packages/compiler/package.json
npm ci
npm test
npm run build
npm pack --workspace carmen-core --dry-run
npm pack --workspace carmen-cli --dry-run
```

Comprueba que los tarballs incluyen `dist/`, `README.md`, `LICENSE` y el `bin` `carmen`.

**Paso 2: Publicar primero el core**
```bash
npm login
npm publish --workspace carmen-core --access public
```

**Paso 3: Publicar el CLI**
```bash
npm publish --workspace carmen-cli --access public
```

`carmen-cli` depende de la versión exacta de `carmen-core`, así que el core debe estar publicado antes.

**Paso 4: Smoke test global**
```bash
npm install -g carmen-cli
carmen version
carmen compile cancion.mr -o cancion.mid
carmen check cancion.mr
carmen help
```
