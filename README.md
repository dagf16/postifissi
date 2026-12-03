# PostiFissi

Motore di ricerca dei concorsi pubblici italiani: schede in italiano semplice, verificate sulle fonti ufficiali, con link diretto al bando.

Anteprima gratuita: [https://dagf16.github.io/postifissi/](https://dagf16.github.io/postifissi/)

## Come è fatto

- `src/data/concorsi.json` — i concorsi (solo bandi verificati su fonti ufficiali, con data di ultima verifica).
- `src/content/` — guide pratiche e pagine istituzionali (Chi siamo, Privacy, Cookie, Contatti).
- `src/assets/` — CSS, JS leggero (filtri, tema chiaro/scuro, scadenze), logo, immagini social.
- `src/build.mjs` — generatore statico senza dipendenze esterne, produce `dist/`.
- `scripts/og.py` — rigenera le anteprime social (richiede `cairosvg`).
- `research/` — note sulle fonti e controllo dei link.
- `.github/workflows/deploy-pages.yml` — pubblicazione su GitHub Pages a ogni push su `main`, su richiesta, e ogni giorno alle 06:00 UTC (per spostare in archivio i bandi scaduti).

## Comandi

```bash
npm run og           # (facoltativo) rigenera le immagini social
npm run build:pages  # genera dist/ per GitHub Pages (percorso /postifissi/)
npm run preview      # anteprima locale su http://localhost:3000/postifissi/
```

Variabili di ambiente del build:

| Variabile   | Uso attuale                                         | Dominio dedicato (futuro)      |
|-------------|-----------------------------------------------------|--------------------------------|
| `BASE_PATH` | `/postifissi` (predefinito)                         | stringa vuota (`""`)           |
| `SITE_URL`  | `https://dagf16.github.io/postifissi`               | `https://tuodominio.it`        |
| `BUILD_NOW` | data di riferimento (solo per test sull'archivio)   | —                              |

Esempio per un dominio sulla radice:

```bash
BASE_PATH= SITE_URL=https://esempio.it npm run build
```

## Pubblicazione

Il sito è pubblicato su GitHub Pages dal workflow `Deploy GitHub Pages`. Nella scheda *Settings → Pages* del repository il sorgente deve essere **GitHub Actions**.

## Regole editoriali

1. Mai inventare concorsi, date, posti o requisiti: se un dato non c'è, scrivere «non specificato».
2. Ogni concorso ha un link ufficiale funzionante (inPA o sito dell'ente).
3. I bandi scaduti vanno in `/archivio/` a ogni build (e vengono segnalati subito anche nel browser).
4. Nessun segreto nel repository. Nessuna pubblicità attiva finché le pagine Privacy e Cookie non sono completate con i dati del titolare.
