# Générer le fichier .EXE

Voici comment transformer votre code en un logiciel Windows installable.

## 1. Installation des dépendances

Assurez-vous d'avoir installé toutes les librairies nécessaires :

```bash
npm install
```

## 2. Création de l'exécutable

Lancez simplement cette commande magique. Elle va :
1. Compiler votre code React (HTML/CSS/JS) en version optimisée.
2. Empaqueter le tout avec Electron.
3. Créer un installateur `.exe` dans le dossier `dist`.

```bash
npm run electron:build
```

## 3. Récupérer votre logiciel

Une fois la commande terminée (cela peut prendre 1 à 2 minutes), allez dans le dossier :

`dist/`

Vous y trouverez un fichier nommé **Pixel Companion Setup 1.0.0.exe**.
C'est votre application ! Vous pouvez l'envoyer à vos amis ou l'installer sur votre bureau.

## Notes Importantes

- **API Key** : Si vous utilisez `process.env.API_KEY`, assurez-vous que votre clé est codée en dur ou gérée via un fichier `.env` qui est lu au démarrage, car l'exe compilé n'a pas accès à vos variables système de développement. Pour cet exemple, assurez-vous que votre clé API est bien définie dans le code ou via un mécanisme de configuration.
