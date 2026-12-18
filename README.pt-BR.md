<p align="center"><img src="assets/demo.gif" alt="ARA 1625 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1625 logo" width="120"></p>

# ARA 1625 — Atlas dos Sistemas do Corpo Humano

**Cada sistema do corpo em um cartão de função — cobertura de estudo de relance.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1625/actions/workflows/ci.yml/badge.svg)

## O que faz

ARA 1625 acompanha cartões de estudo dos sistemas do corpo humano: confiança por sistema, estruturas-chave e horas de estudo, com cobertura frente aos onze sistemas clássicos, destaque do sistema mais fraco e classes de revisão.

- body systems silhouette — dark premium dashboard, glass cards, neon accent #a3e635
- Inputs: Confiança, Estruturas-chave, Horas de estudo
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 1625](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1625 demo
./bin/ara1625 atlas exemplo/exemplo.json
./bin/ara1625 grafico assets/grafico.svg
./bin/ara1625 serve   # http://127.0.0.1:16250
make check
```

## Demo determinística

```text
ARA 1625 — Atlas dos Sistemas do Corpo Humano (demo, 2026-12-18)
- Nervous                82.00 %     forte
- Cardiovascular         76.00 %     forte
- Respiratory            68.00 %     em desenvolvimento
- Digestive              59.00 %     em desenvolvimento
- Musculoskeletal        71.00 %     em desenvolvimento
- Immune                 44.00 %     precisa revisar
6 registros · média 66.67 · maior Nervous · menor Immune
```

## Exemplo de entrada

[`exemplo/exemplo.json`](exemplo/exemplo.json) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1625","porta":16250}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/atlas` | analyze `{"items":[...]}` |

## Testes

```bash
make check
```

## Privacidade

Roda só em 127.0.0.1; seus dados nunca saem desta máquina. Sem telemetria, sem CDN, sem contas.

## Limites honestos

Apenas apoio ao estudo — não substitui educação médica, diagnóstico ou cuidado de um profissional de saúde.

MIT · Copyright (c) 2026 allyxzs
