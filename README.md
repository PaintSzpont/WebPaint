# Paint Szpont

Online paint z kolaboracją w czasie rzeczywistym

## Technologie

- **Framework**: Next.js 16.2.0 (App Router)
- **Język**: TypeScript
- **Frontend**: React 19.2.4
- **Stylowanie**: Tailwind CSS v4 + Radix UI Themes
- **Ikony**: Lucide React
- **Internacjonalizacja**: next-intl

## Wymagania

- Node.js 20.x lub nowszy
- pnpm 8.x lub nowszy

## Instalacja pnpm

Jeśli nie masz zainstalowanego pnpm, możesz zainstalować go za pomocą:

```bash
npm install -g pnpm
```

Lub używając Corepack (wbudowany w Node.js 20+):

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

## Instalacja projektu

1. Sklonuj repozytorium:

```bash
git clone <adres-repozytorium>
cd paint-szpont
```

2. Zainstaluj zależności:

```bash
pnpm install
```

## Uruchomienie

### Tryb deweloperski

```bash
pnpm dev
```

Strona będzie dostępna pod adresem [http://localhost:3000](http://localhost:3000).

### Build produkcyjny

1. Zbuduj projekt:

```bash
pnpm build
```

2. Uruchom serwer produkcyjny:

```bash
pnpm start
```

Strona będzie dostępna pod adresem [http://localhost:3000](http://localhost:3000).

## Struktura projektu

```
paint-szpont/
├── src/
│   ├── app/                    # App Router Next.js
│   │   ├── [locale]/          # Lokalizacja (en, pl)
│   │   │   ├── layout.tsx     # Layout z i18n
│   │   │   └── page.tsx       # Strona główna
│   │   ├── globals.css        # Globalne style
│   │   └── favicon.ico        # Ikona strony
│   ├── components/            # Komponenty React
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── hero-section.tsx
│   │   ├── features-section.tsx
│   │   ├── feature-card.tsx
│   │   ├── canvas-preview.tsx
│   │   ├── cta-section.tsx
│   │   └── index.ts
│   ├── i18n/                  # Konfiguracja i18n
│   │   ├── request.ts
│   │   ├── routing.ts
│   │   └── navigation.ts
│   └── proxy.ts
├── messages/                   # Tłumaczenia
│   ├── en.json
│   └── pl.json
├── public/                    # Statyczne zasoby
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── pnpm-workspace.yaml
```

## Dostępne skrypty

| Komenda      | Opis                          |
| ------------ | ----------------------------- |
| `pnpm dev`   | Uruchamia serwer deweloperski |
| `pnpm build` | Buduje wersję produkcyjną     |
| `pnpm start` | Uruchamia serwer produkcyjny  |
| `pnpm lint`  | Sprawdza kod za pomocą ESLint |

## Licencja

Ten projekt jest udostępniony na licencji [The Unlicense](https://unlicense.org). Klient posiada pełne prawa do projektu i może go dowolnie wykorzystywać, modyfikować i rozpowszechniać.
