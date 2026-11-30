# gooni.tech

**Programmieren lernen, 5 Minuten am Tag.** gooni.tech ist eine Lern-App für Programmiersprachen mit kurzen, spielerischen Lektionen, XP, Tages-Serien, Tageszielen, Erfolgen und einer wöchentlichen Rangliste.

Kurse zum Start:

| Kurs | Einheiten | Lektionen |
| --- | --- | --- |
| 🐍 Python | Grundlagen · Logik & Schleifen · Daten & Funktionen | 9 |
| ⚡ JavaScript | Grundlagen · Logik & Schleifen · Arrays, Objekte & Funktionen | 9 |
| 🎨 HTML & CSS | HTML-Grundlagen · CSS-Grundlagen · Profi-Wissen | 9 |
| ☕ Java | Grundlagen · Kontrollfluss · Objektorientierung | 9 |
| ⚙️ C++ | Grundlagen · Kontrollfluss · Funktionen & Objekte | 9 |

## Funktionen

- **Konten:** Registrierung, Login mit Benutzername oder E-Mail, Logout, Profil (Anzeigename, Avatar, Tagesziel, Zeitzone), Passwort ändern, Konto löschen
- **Sicherheit:** Passwörter mit scrypt + Salt gehasht, Sessions als HttpOnly-Cookie (nur Token-Hash in der DB), Rate-Limit für Login und Registrierung, Origin-Prüfung gegen CSRF, strikte Content-Security-Policy, Lösungen werden erst nach der Antwort vom Server geliefert
- **Lernen:** Lernpfad mit Einheiten und Lektionen, die nacheinander freigeschaltet werden. Jede Lektion hat eine kurze Erklärung und Übungen in drei Formaten: Multiple Choice, Lückentext und Code-Puzzle. Falsche Antworten kommen am Ende der Lektion noch einmal.
- **Motivation:** 10 XP pro neuer Lektion (+5 Bonus ohne Fehler), 5 XP fürs Wiederholen, Level, Tages-Serie, Tagesziel, 7-Tage-Statistik, 9 Erfolge, Rangliste der letzten 7 Tage
- **Oberfläche:** eigenes Design, Hell/Dunkel-Modus automatisch, mobil nutzbar (Navigation unten), Tastatur-Kürzel in Lektionen (1–4, Enter)

## Technik

- **Backend:** Node.js (≥ 22.13) mit Express
- **Datenbank:** SQLite über das eingebaute `node:sqlite` (keine nativen Pakete, keine extra Datenbank nötig)
- **Frontend:** Vanilla JavaScript ohne Build-Schritt (`public/`)
- **Tests:** `node:test`

```
server.js            Startpunkt
src/app.js           API (Auth, Profil, Kurse, Lektionen, Stats, Rangliste)
src/db.js            Datenbankschema
src/security.js      Passwort-Hashing, Tokens, Rate-Limit
src/content/         Kursinhalte (eine Datei pro Sprache)
public/              Frontend (index.html, app.js, styles.css)
tests/               API- und Inhalts-Tests
```

## Lokal starten

```bash
git clone https://github.com/tschiltschi/goon.tech.git
cd goon.tech
npm install
npm start
```

Dann http://localhost:3000 öffnen, ein Konto anlegen und loslegen. Die Datenbank liegt in `data/gooni.db` und wird beim ersten Start automatisch angelegt.

Weitere Befehle:

```bash
npm run dev   # Neustart bei Dateiänderungen
npm test      # Tests ausführen
```

## Konfiguration

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `PORT` | `3000` | Port des Servers |
| `DB_PATH` | `./data/gooni.db` | Pfad zur SQLite-Datei |
| `TRUST_PROXY` | – | Auf `1` setzen, wenn die App hinter einem Reverse-Proxy (Nginx, Render, Railway, Fly.io …) läuft |
| `COOKIE_SECURE` | – | `true` erzwingt das `Secure`-Flag am Session-Cookie (ohne HTTPS dann kein Login möglich) |

## Deployment

Wichtig: Die SQLite-Datei muss auf einem **dauerhaften Speicher** liegen, sonst gehen Konten beim Neustart verloren.

### Mit Docker (eigener Server / VPS)

```bash
docker build -t gooni-tech .
docker run -d --name gooni -p 3000:3000 -v gooni-data:/app/data --restart unless-stopped gooni-tech
```

Davor einen Reverse-Proxy mit HTTPS (z. B. Caddy oder Nginx) setzen und `-e TRUST_PROXY=1` mitgeben. Mit Caddy reicht diese `Caddyfile`:

```
gooni.tech {
  reverse_proxy localhost:3000
}
```

### Render / Railway / Fly.io

1. Repository verbinden, Build-Befehl `npm install`, Start-Befehl `npm start`
2. Ein Volume/Disk anlegen und z. B. unter `/data` einhängen
3. Umgebungsvariablen setzen: `DB_PATH=/data/gooni.db`, `TRUST_PROXY=1`
4. Die Domain `gooni.tech` in den Einstellungen des Anbieters hinzufügen und beim Domain-Anbieter den angezeigten DNS-Eintrag setzen

### Backups

Die gesamte App-Datenbank ist eine Datei. Für ein Backup im laufenden Betrieb:

```bash
sqlite3 /pfad/zu/gooni.db ".backup gooni-backup.db"
```

## Neue Inhalte hinzufügen

Jeder Kurs ist eine Datei in `src/content/`. Lektionen haben eine Erklärung (`intro`) und Übungen:

```js
{ type: 'choice', prompt: 'Frage?', code: 'optionaler Code', options: ['A', 'B'], answer: 1, explain: 'Warum' }
{ type: 'input',  prompt: 'Ergänze', code: 'print(___)', answer: ['"Hi"', "'Hi'"], explain: '...' }
{ type: 'order',  prompt: 'Baue', tokens: ['print', '(', ')'], distractors: ['echo'], explain: '...' }
```

Lektions-IDs entstehen aus der Position (`python-1-2` = Python, Einheit 1, Lektion 2). Neue Lektionen daher **hinten anhängen**, damit gespeicherter Fortschritt passt. Ein neuer Kurs wird in `src/content/index.js` eingetragen. `npm test` prüft danach automatisch, dass jede Übung lösbar ist.

## Lizenz

Alle Rechte vorbehalten.
