# ara1997 · Holiday Feast Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Dimensiona el plato principal, programa el horno y mantén las sobras seguras.**

## Qué hace

Elige invitados, plato principal (pavo, jamón, rosbif, asado de nueces, salmón entero), su peso, acompañamientos y la hora de servir: el planificador recomienda el peso del principal, calcula minutos de horno y reposo, la hora de encender el horno, porciones, sobras esperadas, total de acompañamientos y la temperatura interna segura.

## Demo (determinista, sin conexión)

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

Gráfico generado por la propia herramienta (`./bin/ara1997 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1997 serve        # http://127.0.0.1:19970
./bin/ara1997 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1997","porta":19970}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/feast` | cálculo principal, cuerpo JSON como `exemplo/feast.json` |

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos del núcleo, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Los minutos de horno son estimaciones de planificación: los hornos, la forma del ave y la temperatura inicial varían, así que verifica siempre con un termómetro de cocina (aves 74 °C). Sobras: refrigera en 2 horas (1 hora sobre 32 °C) en recipientes bajos, úsalas en 3–4 días o congela, recalienta una vez a 74 °C por completo y descongela el principal en la nevera, nunca en la encimera. Ante la duda, deséchalo. No es una autoridad en seguridad alimentaria.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
