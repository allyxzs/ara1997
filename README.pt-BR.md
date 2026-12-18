# ara1997 · Holiday Feast Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Dimensione o prato principal, agende o forno e mantenha as sobras seguras.**

## O que faz

Escolha convidados, prato principal (peru, presunto, rosbife, assado de castanhas, salmão inteiro), o peso, acompanhamentos e a hora de servir: o planejador recomenda o peso do principal, calcula minutos de forno e descanso, a hora de ligar o forno, porções, sobras esperadas, total de acompanhamentos e a temperatura interna segura.

## Demo (determinística, offline)

```bash
./bin/ara1997 demo
./bin/ara1997 feast exemplo/feast.json
```

```json
{
  "main": "turkey",
  "guests": 10,
  "recommended_kg": 4.5,
  "cook_min": 220,
  "rest_min": 30,
  "total_oven_min": 250,
  "oven_start": "14:50",
  "servings_from_main": 12,
  "leftover_servings": 2,
  "sides_total_g": 4800,
  "safe_temp_c": 74,
  "warnings": [
    "leftover_safety",
    "reheat"
  ]
}
```

![Screenshot](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1997 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1997 serve        # http://127.0.0.1:19970
./bin/ara1997 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1997","porta":19970}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/feast` | cálculo principal, corpo JSON como `exemplo/feast.json` |

## Testes

```bash
make check
```

Os testes cobrem os cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Os minutos de forno são estimativas de planejamento — fornos, formato da ave e temperatura inicial variam, então confira sempre com termômetro culinário (aves 74 °C). Sobras: refrigere em até 2 horas (1 hora acima de 32 °C) em potes rasos, use em 3–4 dias ou congele, reaqueça uma vez a 74 °C por inteiro e descongele o principal na geladeira, nunca na bancada. Na dúvida, descarte. Não é autoridade em segurança alimentar.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
