## Poster Studio (MariaDB + Express)

Aplicație web simplă pentru:

- conectare la baza de date MariaDB;
- afișare date din tabelul `products` în site;
- creare/salvare șabloane (template-uri) cu nume personalizat;
- generare afișe printabile în formatele A3/A4/A5;
- memorare imprimantă preferată în șablon (ca recomandare la print).

---

## Ghid pas cu pas (Visual Studio / Visual Studio Code)

> Mai jos ai pașii exacți, de la zero, ca să pornești proiectul.

### 1) Instalează ce ai nevoie

1. **Node.js 20+** (recomandat LTS): https://nodejs.org
2. **MariaDB Server** (sau MySQL): https://mariadb.org/download/
3. (Opțional) **HeidiSQL** / **DBeaver** ca să vezi ușor tabelele din DB.

Verifică în terminal:

```bash
node -v
npm -v
```

### 2) Creează baza de date în MariaDB

Conectează-te la MariaDB și rulează:

```sql
CREATE DATABASE poster_studio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

> Tabelele `products` și `poster_templates` se creează automat la pornirea aplicației.

### 3) Deschide proiectul în IDE

#### Varianta A: Visual Studio Code

1. File → Open Folder → selectezi folderul proiectului.
2. Terminal → New Terminal.

#### Varianta B: Visual Studio (clasic)

1. Open → Folder → selectezi folderul proiectului.
2. Deschizi terminalul integrat (View → Terminal).

### 4) Configurează fișierul `.env`

1. Copiază fișierul `.env.example` ca `.env`.
2. Completează valorile reale:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=parola_ta
DB_NAME=poster_studio
```

### 5) Instalează dependențele și pornește aplicația

În terminal, din folderul proiectului:

```bash
npm install
npm start
```

Dacă totul e ok, vezi mesajul:

```text
Server pornit pe http://localhost:3000
```

### 6) Folosește aplicația în browser

1. Deschizi `http://localhost:3000`.
2. În secțiunea **Salvează un șablon nou** completezi:
   - nume șablon,
   - titlu/subtitlu,
   - culoare accent,
   - imprimantă preferată,
   - dacă vrei să apară prețul.
3. Apeși **Salvează șablon**.
4. În secțiunea de jos alegi formatul **A3 / A4 / A5** pentru produsul dorit.
5. Se deschide pagina de afiș → apeși **Printează**.

### 7) Printare la imprimanta dorită

Browserul **nu poate selecta automat imprimanta** fără dialog (limitare de securitate).

Flux corect:

1. Deschizi afișul (A3/A4/A5).
2. Apeși **Printează**.
3. Selectezi imprimanta din dialogul sistemului.
4. Confirmi formatul și orientarea.

---

## Structura proiectului

- `src/server.js` – rutele web și pornirea aplicației;
- `src/db.js` – conexiunea MariaDB + creare tabele + operații DB;
- `views/index.ejs` – pagina principală (produse + șabloane);
- `views/poster.ejs` – pagina printabilă A3/A4/A5;
- `public/styles.css` – stiluri UI + reguli de print.

---

## Probleme frecvente

### 1) `npm install` dă eroare 403/registry

Înseamnă că mediul curent blochează accesul la npm registry (politică rețea/proxy).
Rulează proiectul pe mașina ta locală sau configurează registry/proxy corect.

### 2) `Cannot find module 'dotenv'`

Apare când dependențele nu au fost instalate.
Soluție: rulează `npm install` și apoi `npm start`.

### 3) Nu se conectează la MariaDB

Verifică:

- serverul MariaDB este pornit;
- user/parolă corecte în `.env`;
- baza `poster_studio` există;
- portul (de obicei 3306) este corect.
