# Créer l'exécutable avec Python (.exe)

Cette version utilise **Python** (via `pywebview`) pour créer la fenêtre de bureau transparente, tout en conservant l'interface riche en React.

## 1. Prérequis

Assurez-vous d'avoir Python installé, ainsi que Node.js pour construire la partie interface.

```bash
# 1. Installer les dépendances JS
npm install

# 2. Installer les dépendances Python
pip install -r requirements.txt
```

## 2. Construction de l'interface

Avant de créer l'exécutable Python, nous devons "compiler" le code React en fichiers HTML/JS classiques.

```bash
npm run build
```

Cela va créer un dossier `build/` qui contient votre interface.

## 3. Lancer l'app en mode Python

Vous pouvez tester l'application directement avec Python (assurez-vous d'avoir défini votre API Key dans votre système) :

Windows (PowerShell) :
```powershell
$env:API_KEY="votre_cle_ici"; python main.py
```

Mac/Linux :
```bash
export API_KEY="votre_cle_ici" && python main.py
```

## 4. Créer le fichier .exe (Standalone)

Pour créer un fichier unique `.exe` que vous pouvez partager :

```bash
pyinstaller --noconsole --onefile --add-data "build;build" --name "PixelCompanion" main.py
```

*Explication de la commande :*
* `--noconsole` : Cache la fenêtre noire de commande au lancement.
* `--onefile` : Crée un seul fichier .exe.
* `--add-data "build;build"` : Inclut le dossier de l'interface React À L'INTÉRIEUR de l'exe. (Sur Mac/Linux, utilisez `build:build` avec deux points).

Votre application se trouvera dans le dossier `dist/`.
