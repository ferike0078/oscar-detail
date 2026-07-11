# Starter sablon – olvasd el projektindításkor

Ez a fájl a Claude Code által automatikusan betöltött projekt-memória. Minden
egyes új projektnél, amit ebből a starterből másolsz ki, **ezt a fájlt töltsd
fel a projekt saját infóival** (lásd lent a kitöltendő szekciót) – amit ide
írsz, azt minden jövőbeli beszélgetésben látni fogom, anélkül hogy újra el
kellene magyarázni.

## Miért így épül fel ez a repó

- **`frontend/`** – Vite + React + Tailwind CSS (v4) váz, előkészítve, de
  **nincs telepítve** (nincs `node_modules`, nem futott `npm install`). Így a
  starter mappa gyors másolható, kicsi, és minden projekt a saját verzióival
  telepít. Tailwind v4-nél nincs szükség `tailwind.config.js` /
  `postcss.config.js` fájlra: a `@tailwindcss/vite` plugin (lásd
  `vite.config.js`) és a `src/index.css`-ben lévő `@import "tailwindcss";`
  sor elég. Ha egyedi téma (színek, fontok) kell, azt a `src/index.css`-ben
  `@theme { ... }` blokkal lehet felvenni, vagy visszaállni classic
  configra – ezt projektenként döntsd el, ha kell.
- **`backend/`** – szándékosan üres. Nincs egységes backend stack minden
  projekthez (van ami Node/Express, van ami Python/FastAPI, van ami nem is
  igényel backendet), ezért ezt projektenként állítjuk fel közösen, amikor
  aktuálissá válik. Ha egy új projektben backend kell, szólj, és
  segítek felállítani a struktúrát az adott projekt igényei szerint.
- **`assets/`** – ide kerül minden kép, amit fel akarsz használtatni velem
  (referenciák, logók, mockupok, ikonok stb.). Amit ide teszel, azt el tudom
  olvasni/megnézni a beszélgetés során.
- **`.gitignore`** – lefedi a `node_modules`, `dist`, `.env`, log fájlok,
  editor/OS szemét, és a Python-os cache fájlokat is (arra az esetre, ha egy
  projektben Python backend lesz).
- **`CLAUDE.md`** (ez a fájl) – ez az egyetlen fájl, amit mindig
  automatikusan beolvasok egy projekt megnyitásakor. Ezért ide kerül minden
  olyan infó, amit szeretnél, hogy tudjak az adott projektről, anélkül hogy
  minden beszélgetés elején el kellene mondanod.

## Teendők, amikor ezt a startert egy új projekthez másolod

1. Másold be a teljes `starter/` mappa tartalmát az új projekt helyére.
2. Töltsd ki lent a "Projekt infó" szekciót (projekt neve, célja, stack
   döntések, bármi fontos kontextus).
3. Ha frontend kell: `cd frontend && npm install`, utána `npm run dev`.
4. Ha backend kell: szólj, és közösen eldöntjük a stacket, majd felállítjuk
   a `backend/` mappát.
5. Ha vannak referenciaképek (design, logó, mockup): tedd az `assets/`
   mappába.
6. Ha a projekt git repo lesz, itt van már `.gitignore` – nincs más dolgod,
   csak `git init`.

## Projekt infó (ezt töltsd ki minden új projektnél)

- **Projekt neve:**
  Oscar Detail
- **Cél / mit csinál:**
  Ez a saját autókozmetikai vállalkozásom weboldala lesz. Célom egy profi és letisztult 1 landingpage készitése frontendre.
- **Célközönség:**
  Ügyfelek keresése és informálása.
- **Kulcs funkciók:**
  Első körben egy profi frontend létrehozása késöbb csak ha külön kérem időpontfoglaló funkció hozzáadása.
- **Backend stack (ha releváns):**
  Csak ha kérem szeretnék regisztrációt létrehozni ahol az ügyfél be tud jelentkezni ahol látja a saját profilját ahová a saját autóit hozzá tudja adni. MongoDB-ben szeretném az adatbázist létrehozni node+expresszel. Kelleni fog külön projectek adatbázis ahová minden elkezdett munkát el tudok menteni elötte, utána képekkel együtt. Szeretném hogy az ügyfél is lássa a profiljában az adott autóhoz tartozó historyt hogy mikor volt utoljára nálam és az elötte utána képeket is. Ez egy komolya project lesz, mindent profi módon szeretnék. Lesz egy külön admin rész az oldalon ahová csak én tudok belépni a projecteket kezelni. Kelleni fog valami képfeltöltő oldal is hogy könnyű legyen az elötte utána képek feltöltése az adatbázisba.
- **Egyéb fontos infó / döntések:**
  Jövőben csak ha kérem szeretnék mobilos appot is késziteni hogy az ügyfelek könnyen tudjanak bejelentkezni. Szükség lesz ennek profi módon beállitására.
