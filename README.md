# 🧩 Crossword Solver

Ce projet implémente une fonction JavaScript (`crosswordSolver`) capable de résoudre des grilles de mots croisés vides à partir d'un ensemble de mots.

La fonction et toutes ses dépendances se trouvent dans le fichier `crosswordSolver.js`.
Le projet comprend aussi un fichier test `crossword_test.js`.

## Instructions de départ

L'objectif principal est de créer la fonction `crosswordSolver(puzzle, words)` qui prend deux arguments :

1.  Un **puzzle vide** : une chaîne de caractères représentant la grille, où :
    - Chaque caractère est soit un chiffre (`0`, `1`, `2`), un point (`.`), soit un saut de ligne (`\n`).
    - Un chiffre (`0`, `1`, `2`) indique le nombre de mots (aucun, un ou deux) commençant à cette position.
    - Un point (`.`) représente une case qui ne doit pas être remplie (case noire).
2.  Une **liste de mots** : un tableau de chaînes de caractères à placer dans le puzzle.

La fonction doit :

- **Imprimer** sur la console une chaîne de caractères représentant le puzzle rempli avec les mots
- ou
- **Imprimer** `'Error'` si le puzzle ou la liste de mots ne garantit pas une solution unique ou si le format est invalide.

## Structure et Fonctionnement du Code

Le code utilise une approche structurée avec une vérification des données entrées et un algorithme de backtracking pour trouver la solution.

### 1. Pré-traitement

Plusieurs fonctions assurent la validité et la préparation du puzzle :

- `parseGrid(puzzle)` : Transforme la chaîne du puzzle en tableau 2D (matrice).
- `validateGrid(grid)` : Vérifie que les chiffres de départ (`0`, `1`, `2`) correspondent aux emplacements réels des mots.
- `validateWords(words)` : S'assure que les mots ne contiennent que des lettres.
- `positionWords(grid)` : Identifie tous les emplacements de mots nécessaires (coordonnées, direction, longueur).

### 2. Résolution

La résolution est gérée par une fonction récursive :

- `backTracking(grid, positions, words, solutions, ...)` :
  - Elle explore toutes les combinaisons possibles en essayant de placer chaque mot non utilisé dans l'emplacement actuel.
  - Si un mot est placé, elle passe à l'emplacement suivant.
  - Si une branche ne mène à rien, elle retire le mot (`removeWord`) et remonte pour essayer une autre option.

Fonctions auxiliaires pour le backtracking :

- `canPlaceWord(...)` : Vérifie la compatibilité du mot avec l'emplacement (longueur et lettres croisées).
- `placeWord(...)` / `removeWord(...)` : Fonctions pour placer et retirer un mot de la grille temporaire.

### 3. Gestion des Erreurs

La fonction principale s'assure que la solution est valide et unique :

- Elle vérifie que le nombre de mots à placer correspond au nombre d'emplacements (`positions.length !== words.length`).
- Elle vérifie le nombre de solutions trouvées par `backTracking` :
  - `0` solution trouvée : Invalide.
  - `> 1` solution trouvée (non unique) : Invalide.
  - `1` seule solution trouvée : la solution est convertie en string finale.

## Comment L'utiliser

### Prérequis

- Fichier `crosswordSolver.js`.
- Node.js (ou un environnement JavaScript capable d'exécuter des modules).
- Le fichier test actuellement présent dans le dossier vérifie toutes les questions de l'audit + des questions bonus.

### Exemple d'exécution

Vous devez importer et appeler la fonction en lui fournissant la grille (string) et la liste de mots (array).

```javascript
// Exemple d'utilisation dans un fichier test.js
const { crosswordSolver } = require("./crosswordSolver");

const emptyPuzzle = "2001\n0..0\n1000\n0..0";
const words = ["casa", "alan", "ciao", "anta"];

// Le résultat est soit la grille résolue, soit "Error"
const solution = crosswordSolver(emptyPuzzle, words);

console.log(solution);

/*
Sortie pour cet exemple :
casa
i.l.
anta
o..n
*/
```
