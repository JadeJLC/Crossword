# Crossword Solver

<div align="center">

**Algorithme de résolution automatique de grilles de mots croisés en JavaScript.**

</div>

## Aperçu

Crossword Solver est un programme JavaScript qui résout automatiquement des grilles de mots croisés vides à partir d'une liste de mots fournie. L'algorithme utilise le backtracking pour explorer toutes les combinaisons possibles et garantir une solution unique.
C'est un projet d'études en groupe développé dans le cadre de la formation à Zone01, servant d'introduction à JavaScript et à l'algorithmique de résolution de contraintes.

## Fonctionnalités

- **Parsing de grille** : Conversion d'une chaîne de caractères en grille de mots croisés.
- **Validation des données** : Vérification de la cohérence entre la grille et les mots fournis.
- **Résolution par backtracking** : Algorithme récursif pour trouver la solution unique.
- **Détection d'unicité** : S'assure qu'il existe une et une seule solution au puzzle.
- **Gestion d'erreurs** : Détecte et signale les puzzles invalides ou sans solution unique.

## Technologies utilisées

**Language:**

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/fr/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

## Utilisation

### Prérequis

Node.js doit être installé sur votre ordinateur.

- **Node.js**: Version 14 ou plus. Téléchargement : [nodejs.org](https://nodejs.org/).

### Installation

1.  **Cloner le repo**
```bash
    git clone https://github.com/JadeJLC/Crossword.git
    cd Crossword
```

2.  **Utiliser la fonction**

    Créez un fichier test ou utilisez le fichier existant `crossword_test.js` :
```javascript
    const { crosswordSolver } = require("./crosswordSolver");

    const emptyPuzzle = "2001\n0..0\n1000\n0..0";
    const words = ["casa", "alan", "ciao", "anta"];

    crosswordSolver(emptyPuzzle, words);
```

3.  **Exécuter le programme**
```bash
    node crossword_test.js
```

### **Format de la grille**

La grille est représentée par une chaîne de caractères où :

- **Chiffres (0, 1, 2)** : Indiquent le nombre de mots commençant à cette position
  - `0` : Aucun mot ne commence ici
  - `1` : Un mot commence ici (horizontal ou vertical)
  - `2` : Deux mots commencent ici (horizontal et vertical)
- **Point (.)** : Case noire qui ne doit pas être remplie
- **Saut de ligne (\n)** : Séparation des lignes

### **Exemple d'utilisation**
```javascript
const emptyPuzzle = "2001\n0..0\n1000\n0..0";
const words = ["casa", "alan", "ciao", "anta"];

crosswordSolver(emptyPuzzle, words);
```

**Sortie attendue :**
```
casa
i..l
anta
o..n
```

### **Gestion des erreurs**

Le programme affiche `'Error'` dans les cas suivants :

- Format de grille invalide
- Nombre de mots ne correspondant pas au nombre d'emplacements
- Chiffres de départ incohérents avec les positions réelles des mots
- Mots contenant des caractères non-alphabétiques
- Aucune solution trouvée
- Multiple solutions possibles (non-unicité)

## Algorithme

### 1. Pré-traitement

- **`parseGrid(puzzle)`** : Transforme la chaîne en tableau 2D (matrice)
- **`validateGrid(grid)`** : Vérifie la cohérence des chiffres de départ
- **`validateWords(words)`** : S'assure que les mots sont valides
- **`positionWords(grid)`** : Identifie tous les emplacements de mots (coordonnées, direction, longueur)

### 2. Résolution

- **`backTracking(grid, positions, words, solutions, ...)`** : 
  - Explore toutes les combinaisons possibles
  - Place chaque mot non utilisé dans l'emplacement actuel
  - Passe récursivement à l'emplacement suivant
  - Retire le mot et remonte si la branche ne mène à rien

### 3. Fonctions auxiliaires

- **`canPlaceWord(...)`** : Vérifie la compatibilité (longueur et lettres croisées)
- **`placeWord(...)`** : Place un mot dans la grille
- **`removeWord(...)`** : Retire un mot de la grille

## Structure du projet
```
project-root/
├── crosswordSolver.js     # Fonction principale et algorithme de résolution
├── crossword_test.js      # Fichier de tests avec cas de validation
└── README.md              # Ce fichier
```

## Development

### Tests

Le projet comprend un fichier de tests complet qui valide :

- Les cas d'usage standard
- Les cas limites
- Les scénarios d'erreur
```bash
node crossword_test.js
```

## Apprentissages clés

Ce projet permet de développer des compétences dans :

- Algorithmes de backtracking et recherche exhaustive
- Manipulation de structures de données 2D
- Validation et parsing de données d'entrée
- Récursion et retour sur trace
- Résolution de problèmes de contraintes
- JavaScript et Node.js

## Autres informations

- Ce projet est un projet de groupe développé dans le cadre de ma formation à Zone01.
- L'objectif était de s'initier à JavaScript tout en développant des compétences en algorithmique avancée.

<div align="center">

Par [JadeJLC](https://github.com/JadeJLC), [Clara Hiesse](https://github.com/clarahiesse), [Thibaud Masurel](https://github.com/ThMasurel)

</div>
