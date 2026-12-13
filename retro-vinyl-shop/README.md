# Retro Vinyl Shop

Semestrálny projekt z predmetu Frontendové technológie. Internetový obchod s vinylovými platňami vytvorený vo Vue.js 3.

**Živá ukážka:** https://dandi273.github.io/FrontEnd_-ur-ovi-_projekt/

## Funkcie

- katalóg albumov s vyhľadávaním a filtrovaním podľa žánru
- detail albumu
- košík so zmenou množstva a odstraňovaním položiek
- objednávkový formulár s validáciou
- košík sa ukladá do localStorage

## Technológie

- Vue.js 3 (Composition API, `<script setup>`)
- TypeScript
- Vue Router
- Pinia
- Vite
- HTML5, CSS3

## Štruktúra

- `src/views` – stránky
- `src/components` – znovupoužiteľné komponenty (AlbumCard, AlbumGrid, AlbumCover, GenreFilter, PriceTag, QuantityInput, CartItemRow, OrderTable, AppHeader, AppFooter)
- `src/stores` – Pinia stores (albums, cart)
- `src/data` – dáta albumov
- `src/router` – nastavenie routera

## Spustenie

```bash
cd retro-vinyl-shop
npm install
npm run dev
```

Produkčný build: `npm run build`.

## Autor

Daniel Ďurčovič