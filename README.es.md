<p align="center"><img src="assets/demo.gif" alt="ARA 1625 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1625 logo" width="120"></p>

# ARA 1625 — Atlas de Sistemas del Cuerpo Humano

**Cada sistema del cuerpo en una tarjeta de función — cobertura de estudio de un vistazo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1625/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1625 sigue tarjetas de estudio de los sistemas del cuerpo humano: confianza por sistema, estructuras clave y horas de estudio, con cobertura frente a los once sistemas clásicos, sistema más débil destacado y clases de revisión.

- body systems silhouette — dark premium dashboard, glass cards, neon accent #a3e635
- Inputs: Confianza, Estructuras clave, Horas de estudio
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1625](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1625 demo
./bin/ara1625 atlas exemplo/exemplo.json
./bin/ara1625 grafico assets/grafico.svg
./bin/ara1625 serve   # http://127.0.0.1:16250
make check
```

## Demo determinista

```text
ARA 1625 — Atlas de Sistemas del Cuerpo Humano (demo, 2026-12-18)
- Nervous                82.00 %     fuerte
- Cardiovascular         76.00 %     fuerte
- Respiratory            68.00 %     en desarrollo
- Digestive              59.00 %     en desarrollo
- Musculoskeletal        71.00 %     en desarrollo
- Immune                 44.00 %     necesita repaso
6 registros · promedio 66.67 · mayor Nervous · menor Immune
```

## Ejemplo de entrada

[`exemplo/exemplo.json`](exemplo/exemplo.json) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1625","porta":16250}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/atlas` | analyze `{"items":[...]}` |

## Pruebas

```bash
make check
```

## Privacidad

Se ejecuta solo en 127.0.0.1; tus datos nunca salen de esta máquina. Sin telemetría, sin CDN, sin cuentas.

## Límites honestos

Solo apoyo al estudio — no sustituye la educación médica, el diagnóstico ni la atención de un profesional de salud.

MIT · Copyright (c) 2026 allyxzs
