# Playwright Sandbox

Environnement de test **End-to-End (E2E)** avec [Playwright](https://playwright.dev/). Ce dépôt sert de bac à sable pour expérimenter l'automatisation de navigateur : écrire des scénarios, déboguer avec l'inspecteur, et tester sur plusieurs moteurs (Chromium, Firefox).

## Structure du projet

```
testing/
├── mySass/              # Application React (cible des tests)
│   └── src/App.tsx      # Landing SaaS, connexion, dashboard tâches
├── tests/               # Scénarios Playwright (*.test.ts)
│   ├── mySass.test.ts   # Tests sur l'app locale
│   └── newtest.test.ts  # Exemple sur un site externe
├── playwright.config.ts # Configuration Playwright
└── package.json
```

## Application de test : mySass

`mySass` est une mini-app React + Vite qui simule un SaaS de gestion de tâches. Elle tourne sur **http://localhost:5173** et expose plusieurs écrans utiles pour s'entraîner :

| Écran | Contenu testable |
|-------|------------------|
| **Landing** | Tarifs (Gratuit / Pro / Team), recherche, fonctionnalités |
| **Connexion** | Formulaire email, plan sélectionné |
| **Dashboard** | Liste de tâches, ajout, cocher/décocher, limite plan gratuit |

## Prérequis

- [Node.js](https://nodejs.org/) (v18+)
- Navigateurs Playwright (installés via la commande ci-dessous)

## Installation

```bash
# Dépendances Playwright (racine du projet)
npm install
npx playwright install

# Dépendances de l'app mySass
cd mySass && npm install
```

## Lancer les tests

**Terminal 1** — démarrer l'application :

```bash
cd mySass
npm run dev
```

**Terminal 2** — exécuter Playwright :

```bash
# Tous les tests
npx playwright test

# Un fichier précis
npx playwright test tests/mySass.test.ts

# Mode UI (inspecteur visuel)
npx playwright test --ui

# Un seul navigateur
npx playwright test --project=chromium

# Mode debug (pause à chaque action)
npx playwright test --debug
```

### Configuration actuelle

| Option | Valeur |
|--------|--------|
| Dossier des tests | `./tests` |
| Pattern | `*.test.ts` |
| Timeout | 30 000 ms |
| Headless | `false` (navigateur visible) |
| Projets | Chromium, Firefox |

---

## Rappel : fonctionnalités principales de Playwright

Section mémo pour les API les plus utilisées au quotidien.

### Navigation & page

```typescript
await page.goto('https://example.com');           // Ouvrir une URL
await page.goBack();                                 // Retour arrière
await page.reload();                                 // Recharger
await page.title();                                  // Titre de la page
await page.url();                                    // URL courante
await page.screenshot({ path: 'capture.png' });      // Capture d'écran
await page.pause();                                  // Pause debug (inspecteur)
```

### Localisation d'éléments (locators)

Playwright recommande les **locators** orientés utilisateur plutôt que les sélecteurs CSS fragiles.

```typescript
page.getByRole('button', { name: 'Choisir Pro' })   // Par rôle ARIA + nom
page.getByText('Connexion')                          // Par texte visible
page.getByLabel('Email')                             // Par label de formulaire
page.getByPlaceholder('Rechercher…')                 // Par placeholder
page.getByTestId('submit-btn')                       // Par data-testid
page.locator('#id')                                  // Sélecteur CSS (dernier recours)
page.locator('xpath=//div')                          // XPath
```

### Actions sur les éléments

```typescript
await locator.click();                               // Clic
await locator.dblclick();                            // Double-clic
await locator.fill('texte');                          // Remplir un input (efface avant)
await locator.type('texte');                          // Saisie caractère par caractère
await locator.press('Enter');                         // Touche clavier
await locator.check();                                // Cocher une checkbox
await locator.uncheck();                              // Décocher
await locator.selectOption('valeur');                 // <select>
await locator.hover();                                // Survol
await locator.focus();                                // Focus
```

### Assertions (`expect`)

```typescript
await expect(page).toHaveTitle('Mon titre');
await expect(page).toHaveURL(/dashboard/);
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toHaveText('Bonjour');
await expect(locator).toContainText('partiel');
await expect(locator).toHaveValue('input value');
await expect(locator).toHaveAttribute('href', '/learn');
await expect(locator).toHaveCount(3);                 // Nombre d'éléments correspondants
```

### Attentes & synchronisation

Playwright **auto-attend** que les éléments soient actionnables avant chaque action. Pour des cas avancés :

```typescript
await page.waitForLoadState('networkidle');          // Attendre le réseau calme
await page.waitForURL('**/dashboard');               // Attendre une URL
await locator.waitFor({ state: 'visible' });         // Attendre un élément
await page.waitForTimeout(1000);                     // Pause fixe (à éviter si possible)
```

### Contexte, onglets & frames

```typescript
const [newPage] = await Promise.all([
  page.context().waitForEvent('page'),               // Attendre un nouvel onglet
  page.getByRole('link', { name: 'Ouvrir' }).click(),
]);
await newPage.waitForLoadState();

const frame = page.frameLocator('iframe[name="x"]'); // Travailler dans une iframe
await frame.getByRole('button').click();
```

### Fixtures & hooks de test

```typescript
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173');
});

test('mon scénario', async ({ page }) => {
  // `page` est fourni automatiquement par la fixture
});

test.describe('groupe de tests', () => {
  test('cas 1', async ({ page }) => { /* … */ });
  test('cas 2', async ({ page }) => { /* … */ });
});
```

### API & interception réseau

```typescript
await page.route('**/api/tasks', (route) =>
  route.fulfill({ status: 200, body: JSON.stringify([]) })
);

const responsePromise = page.waitForResponse('**/api/login');
await page.getByRole('button', { name: 'Connexion' }).click();
const response = await responsePromise;
```

### Autres outils utiles

| Commande | Description |
|----------|-------------|
| `npx playwright codegen url` | Générer du code en enregistrant vos actions |
| `npx playwright show-report` | Ouvrir le rapport HTML après un run |
| `npx playwright test --headed` | Forcer le mode visible |
| `npx playwright test --trace on` | Activer la trace pour le débogage |
| `npx playwright test --grep "motif"` | Filtrer les tests par nom |

## Ressources

- [Documentation Playwright](https://playwright.dev/docs/intro)
- [Best practices — locators](https://playwright.dev/docs/locators)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
