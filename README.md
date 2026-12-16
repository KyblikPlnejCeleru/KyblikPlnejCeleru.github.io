# KyblikPlnejCeleru.github.io — portfolio

Osobní portfolio Romana („KyblikPlnejCeleru“) hostované na **GitHub Pages**:
**https://kyblikplnejceleru.github.io/**

Statický web bez build kroku — čisté HTML, CSS a JavaScript. Žádné závislosti, žádný framework.

## Co na webu najdeš

- **Hero** s představením, terminálem a živými statistikami z GitHub API
- **O mně** — kdo jsem, co dělám a pár slov o přístupu ke kódu
- **Projekty** — filtrovatelná galerie toho nejlepšího z mého GitHubu (včetně živých ukázek)
- **Stack** — jazyky, nástroje a technologie, se kterými pracuju
- **GitHub** — živě načítané statistiky, nejpoužívanější jazyky a naposledy aktualizované repozitáře
- **Kontakt** — odkazy na GitHub

## Struktura

```text
.
├── index.html          # hlavní stránka
├── 404.html            # vlastní stránka pro nenalezené URL
├── css/style.css       # kompletní styl (tmavý neonový design, responzivita, přístupnost, tisk)
├── js/main.js          # navigace, filtr projektů, reveal animace, terminál, GitHub API
├── assets/
│   ├── avatar.jpg      # profilová fotka
│   ├── favicon.svg     # ikonka webu
│   └── og-image.png    # náhled pro sociální sítě
├── robots.txt
├── sitemap.xml
└── .nojekyll           # vypne zpracování přes Jekyll (čistě statické soubory)
```

## Lokální spuštění

Stačí otevřít `index.html` v prohlížeči, nebo spustit jednoduchý server:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Nasazení

Repozitář `KyblikPlnejCeleru.github.io` je nastavený jako **GitHub Pages** (větev `main`, kořen `/`).
Každý push do `main` web automaticky přenasadí.

## Přístupnost a výkon

- Sémantické HTML, skip link, ovladatelnost klávesnicí a viditelné focus stavy
- Respektuje `prefers-reduced-motion`, `prefers-contrast: more` a tiskový styl
- Bez externích knihoven; jediné externí načítání jsou Google Fonts (s systémovým fallbackem) a volitelné GitHub API
- Statická data v HTML fungují i bez JavaScriptu

## Autor

**Roman** — [@KyblikPlnejCeleru](https://github.com/KyblikPlnejCeleru) · postaveno s 🥖 a 🦤
