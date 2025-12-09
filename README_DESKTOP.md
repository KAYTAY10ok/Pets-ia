# Comment créer l'application de bureau (Widget)

Ce projet est configuré pour fonctionner comme un widget de bureau transparent grâce à **Electron**.

## 1. Installation

Ouvrez votre terminal dans ce dossier et lancez :

```bash
npm install
npm install electron --save-dev
```

## 2. Configuration (package.json)

Vous devez ajouter ou modifier ces lignes dans votre `package.json` pour qu'Electron puisse démarrer :

```json
{
  "main": "electron/main.js",
  "scripts": {
    "start": "react-scripts start",
    "electron": "electron .",
    "dev": "concurrently \"npm start\" \"wait-on http://localhost:3000 && electron .\""
  }
}
```

(Note: Pour la commande `dev`, vous aurez peut-être besoin d'installer `npm install concurrently wait-on --save-dev`).

## 3. Lancer l'application

### Mode Développement
Assurez-vous que votre application React tourne (`npm start` sur le port 3000), puis dans un autre terminal :

```bash
npm run electron
```

### Pour créer un fichier exécutable (.exe / .app)
Vous pouvez utiliser `electron-builder` :

1. `npm install electron-builder --save-dev`
2. Ajoutez `"build": "electron-builder"` dans vos scripts `package.json`.
3. Lancez `npm run build`.

## Fonctionnalités Bureau
- **Transparent** : L'application n'a pas de fond carré gris, elle flotte sur votre fond d'écran.
- **Déplaçable** : Vous pouvez cliquer sur le fond du widget (les parties sombres) pour le déplacer n'importe où sur l'écran.
- **Toujours au premier plan** : Le widget restera par-dessus vos autres fenêtres (modifiable dans `electron/main.js` via `alwaysOnTop: false`).
