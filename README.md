# Eco Bliss Bath — Tests automatisés (Cypress)

## 1) Prérequis
- **Windows / macOS / Linux**
- **Node.js 18+** et **npm**
- **Docker Desktop** (pour l’API)
- Ports libres : **4200** (front), **8081** (API)

## 2) Cloner le projet
```bash
git clone <URL_DU_REPO>
cd Eco-Bliss-Bath-V2
3) Lancer l’environnement local
3.1 API (Docker)
bash
Copier le code
docker compose up -d
docker compose ps   # vérifier que symfony & bdd sont "running/healthy"
3.2 Frontend (Angular)
bash
Copier le code
cd frontend
npm i
npm start
# Angular écoute sur http://localhost:4200
Laissez ce terminal ouvert. Ouvrez un nouveau terminal pour Cypress (à la racine).

4) Lancer les tests Cypress
4.1 En mode interactif (recommandé en local)
bash
Copier le code
# depuis la racine du repo
npx cypress open
Lancez ensuite les suites :

API — 6 requêtes Swagger

Fonctionnel — Connexion

Fonctionnel — Panier

Smoke

4.2 En mode headless (CI / console)
bash
Copier le code
npx cypress run
Les vidéos et captures d’écran sont générées par défaut :

cypress/videos/**.mp4

cypress/screenshots/**.png

5) Rapport de test
Option A — simple (par défaut)
Utilisez le résultat console + les vidéos/screenshots.

Joignez le répertoire cypress/videos et cypress/screenshots si besoin.

Option B — Rapport HTML (Mochawesome) (facultatif)
bash
Copier le code
npm i -D cypress-mochawesome-reporter mochawesome mochawesome-merge marge
Dans cypress.config.js :

js
Copier le code
const { defineConfig } = require('cypress')
module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  e2e: {
    baseUrl: 'http://localhost:4200',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
      return config
    },
    env: { apiBase: 'http://localhost:8081' }
  },
})
Dans cypress/support/e2e.js :

js
Copier le code
import 'cypress-mochawesome-reporter/register'
Générer le rapport :

bash
Copier le code
npx cypress run --reporter cypress-mochawesome-reporter
npx mochawesome-merge ./cypress/reports/*.json -o ./cypress/reports/report.json
npx marge ./cypress/reports/report.json -o ./cypress/reports
# Ouvrir ./cypress/reports/mochawesome.html
6) Variables & comptes de test
Compte : test2@test.fr / testtest

Cypress env (dans cypress.config.js) :

apiBase=http://localhost:8081

productOkId=5 ; productOosId=4

7) Dépannage rapide
ECONNREFUSED:4200 → lancez npm start dans frontend.

401 sur /orders → connectez-vous d’abord (cy.apiLogin()), ou ajoutez le token Bearer.

/orders/add → l’API actuelle répond en PUT (doc Swagger à aligner).

yaml
Copier le code

---

# Publier sur GitHub (repo **public**)

Depuis la **racine** du projet :

```bash
git init
git add .
git commit -m "feat: Cypress API+UI (Connexion, Panier, Smoke) + README"

# crée d'abord un repo public vide sur GitHub, puis :
git branch -M main
git remote add origin https://github.com/<tonUser>/eco-bliss-bath-tests.git
git push -u origin main