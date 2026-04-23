# World of Gourmet

React-/Next.js-Frontend fuer die moderne Startseite von World of Gourmet.

## Voraussetzungen

- Node.js 20 oder neuer
- npm 10 oder neuer

## Lokal starten

```bash
npm install
npm run dev:local
```

Danach ist die Seite unter `http://127.0.0.1:3000` erreichbar.

## Checks

```bash
npm run typecheck
npm run build
```

## Netlify Deployment

Die Seite ist als statischer Next.js-Export konfiguriert und kann auf Netlify ohne Next-Server-Runtime veroeffentlicht werden.

Netlify liest die Werte aus `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "out"
```

Im Netlify-Dashboard entsprechen die Einstellungen:

- Build command: `npm run build`
- Publish directory: `out`
- Node version: `20`

## Windows-Schnellstart

In PowerShell oder per Doppelklick:

```powershell
.\start-local.cmd
```

Alternativ in PowerShell, falls lokale Skripte erlaubt sind:

```powershell
.\start-local.ps1
```

Das Skript prueft, ob Node und npm erreichbar sind, installiert bei Bedarf die Abhaengigkeiten und startet den lokalen Next.js-Server.

## Dev-Server im Hintergrund starten

In PowerShell oder per Doppelklick:

```powershell
.\start-dev-background.cmd
```

Alternativ, falls lokale PowerShell-Skripte erlaubt sind:

```powershell
.\start-dev-background.ps1
```

Der Server laeuft danach unter `http://127.0.0.1:3000`. Die Ausgabe steht in `dev-server.log`.
