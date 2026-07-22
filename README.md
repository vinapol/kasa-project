## Source de données (Docker vs Fichier Local JSON)

Par défaut, l'application peut fonctionner avec deux sources de données différentes : soit via l'API backend (Docker), soit directement en local avec le fichier [public/logements.json](file:///home/vinapol/Documents/Formation/kasa-project/public/logements.json).

### 1. Utiliser le fichier JSON local (Recommandé sans Docker)
Si vous ne souhaitez pas lancer Docker ou le backend :
1. Dans le fichier [src/data/data.tsx](file:///home/vinapol/Documents/Formation/kasa-project/src/data/data.tsx), commentez l'appel API Docker et activez l'appel au fichier local comme suit :
   ```typescript
   // fetch('http://localhost:8080/api/properties')
   fetch('http://localhost:5173/logements.json') // à utiliser si on ne veut pas du Docker
   ```
2. Si vous aviez lancé Docker, vous pouvez l'arrêter avec :
   ```bash
   cd Backend
   docker-compose down
   ```

### 2. Utiliser l'API Backend (Docker)
Si vous souhaitez utiliser l'API backend :
1. Lancez le backend via Docker :
   ```bash
   cd Backend
   docker-compose up -d
   ```
2. Dans le fichier [src/data/data.tsx](file:///home/vinapol/Documents/Formation/kasa-project/src/data/data.tsx), modifiez la fonction pour appeler l'API :
   ```typescript
   fetch('http://localhost:8080/api/properties')
   // fetch('http://localhost:5173/logements.json') // à utiliser si on ne veut pas du Docker
   ```
