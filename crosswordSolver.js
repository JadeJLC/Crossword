// ============ PARSER ============
// Objectif : Transformer la string du puzzle en tableau 2D exploitable

function parseGrid(puzzle) {
  // Étape 1 : Découper la string en lignes
  const lines = puzzle.trim().split("\n");
  // Exemple : "2001\n0..0\n1000\n0..0" → ['2001', '0..0', '1000', '0..0']

  // Vérifier que toutes les lignes ont la même longueur
  const width = lines[0].length;
  for (let line of lines) {
    if (line.length !== width) {
      console.log(
        "Error : invalid format. All lines must be of the same length."
      );
      throw new Error("Error");
    }
  }

  // Étape 2 : Transformer chaque ligne en tableau de caractères
  const grid = lines.map((line) => line.split(""));
  // Exemple : '2001' → ['2', '0', '0', '1']

  // Vérifier que chaque caractère est valide
  // Dans un puzzle 2D : maximum 2 mots peuvent commencer à la même position
  // 0 = aucun mot commence, 1 = un mot commence, 2 = deux mots commencent
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const char = grid[r][c];
      if (!/[0-2.]/.test(char)) {
        console.log(
          "Error : invalid format. Puzzle contains invalid characters : ",
          char
        );
        throw new Error("Error"); // Seulement 0, 1, 2 ou . sont valides
      }
    }
  }

  return grid;
}

// Étape 2 : Verifier la validité du puzzle
function validateGrid(grid) {
  const rows = grid.length; // Nombre de lignes
  const cols = grid[0].length; // Nombres de colonnes

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = grid[r][c]; // Recupère la cellule à la position (r,c)

      // Si c'est un point, on l'ignore
      if (cell === ".") continue;

      const expected = Number(cell); // Combien de mots doivent commencer ici
      let count = 0;

      // Mot horizontal
      // On commence ici si on est au bord ou si à gauche c'est un point
      // ET si à droite ce n'est PAS un point
      if (
        (c === 0 || grid[r][c - 1] === ".") &&
        c + 1 < cols &&
        grid[r][c + 1] !== "."
      ) {
        count++;
      }

      // Mot vertical ?
      if (
        (r === 0 || grid[r - 1][c] === ".") &&
        r + 1 < rows &&
        grid[r + 1][c] !== "."
      ) {
        count++;
      }

      // Si le chiffre ne correspond pas → erreur
      if (count !== expected) {
        console.log(
          "Error : invalid format. Incorrect number inside the grid."
        );
        throw new Error("Error");
      }
    }
  }
}

function validateWords(words) {
  // Combine l'array de mots en une seule string pour compter et vérifier les lettres
  const allWords = words.join("");

  // Vérifie que les mots ne contiennent que des lettres
  const letters = /^[a-z\-]+$/i;

  if (!letters.test(allWords)) {
    console.log(
      "Error : invalid format. At least one word contains a non-letter."
    );
    throw new Error("Error");
  }
}

// Étape 3 : Identifier les positions des mots
function positionWords(grid) {
  const positions = []; // tableau pour stocker les positions des mots
  const rows = grid.length; // nombre de lignes
  const cols = grid[0].length; // nombre de colonnes
  let wordIndex = 1; // index des mots

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = grid[r][c]; // recupère la cellule à la position (r,c)
      if (cell === ".") continue; // on s'en fout des points

      // Mot horizontal ?
      if (
        (c === 0 || grid[r][c - 1] === ".") &&
        c + 1 < cols &&
        grid[r][c + 1] !== "."
      ) {
        // Calculer la longueur du mot horizontal
        let length = 0;
        let tempC = c;
        while (tempC < cols && grid[r][tempC] !== ".") {
          length++;
          tempC++;
        }

        positions.push({
          index: wordIndex++,
          row: r,
          col: c,
          direction: "H",
          length: length,
        });
      }
      // Mot vertical ?
      if (
        (r === 0 || grid[r - 1][c] === ".") &&
        r + 1 < rows &&
        grid[r + 1][c] !== "."
      ) {
        // Calculer la longueur du mot vertical
        let length = 0;
        let tempR = r;
        while (tempR < rows && grid[tempR][c] !== ".") {
          length++;
          tempR++;
        }

        positions.push({
          index: wordIndex++,
          row: r,
          col: c,
          direction: "V",
          length: length,
        });
      }
    }
  }
  return positions;
}

// Fonction pour vérifier si un mot peut être placé à une position donnée
function canPlaceWord(grid, position, word) {
  const { row, col, direction, length } = position;

  // Vérifier si la longueur du mot correspond
  if (word.length !== length) {
    return false;
  }

  // Vérifier chaque lettre
  for (let i = 0; i < word.length; i++) {
    const r = direction === "H" ? row : row + i;
    const c = direction === "H" ? col + i : col;

    const currentCell = grid[r][c];

    // Si la case est déjà remplie avec une lettre différente, on vérifie que la lettre dans la case est la lettre qu'on essaye de placer
    if (
      currentCell !== "." &&
      !/[0-2]/.test(currentCell) &&
      currentCell !== word[i]
    ) {
      // Si ce n'est pas la même lettre (il y a un A dans la case et on essaye de placer un E), annule le placement du mot
      return false;
    }
  }

  return true;
}

// Fonction pour placer un mot sur la grille
function placeWord(grid, position, word) {
  const { row, col, direction } = position;
  const placed = []; // Tableau temporaire pour pouvoir annuler l'action facilement si le mot doit être retiré plus tart

  for (let i = 0; i < word.length; i++) {
    const r = direction === "H" ? row : row + i; // Si la direction est H (horizontal), on reste sur la même ligne, sinon on passe à la ligne suivante
    const c = direction === "H" ? col + i : col; // On passe à la colonne suivante si la direction est H

    placed.push({ r, c, old: grid[r][c] }); // Enregistre l'ancienne valeur de la case en cas de besoin
    grid[r][c] = word[i]; // On place la lettre dans le slot
  }

  return placed;
}

// Fonction pour retirer un mot de la grille
function removeWord(grid, placed) {
  for (let { r, c, old } of placed) {
    grid[r][c] = old; // Replace l'ancienne valeur à la place de la valeur actuelle
  }
}

// Fonction de backtracking pour résoudre le puzzle
function backTracking(
  grid,
  positions,
  words,
  solutions,
  index = 0,
  used = new Set()
) {
  // Cas de base : tous les mots ont été placés. On ajoute la grille résolue à l'array solutions
  if (index === positions.length) {
    solutions.push(grid.map((row) => [...row]));
  }

  const position = positions[index];

  // Essayer chaque mot non utilisé
  for (let i = 0; i < words.length; i++) {
    if (used.has(i)) continue;

    const word = words[i];

    // Vérifier si le mot peut être placé
    if (canPlaceWord(grid, position, word)) {
      // Placer le mot
      const placed = placeWord(grid, position, word);
      used.add(i);

      // Continuer avec le prochain emplacement
      backTracking(grid, positions, words, solutions, index + 1, used);

      // Backtrack : retirer le mot
      removeWord(grid, placed);
      used.delete(i);
    }
  }
}

// fonction principale
function crosswordSolver(puzzle, words) {
  try {
    const grid = parseGrid(puzzle);
    validateGrid(grid);
    validateWords(words);
    const positions = positionWords(grid);

    // Vérifie que le nombre de positions correspond au nombre de mots
    if (positions.length !== words.length) {
      console.log(
        "Error : invalid format. The number of letter isn't equal to available slots."
      );
      throw new Error("Error");
    }

    // Résoudre avec backtracking
    // La fonction backtracking envoie les solutions complètes qu'elle trouve dans un array solutions
    let solutions = Array();
    backTracking(grid, positions, words, solutions);

    // Si elle n'a trouvé aucune solution ou si elle en a trouvé plus d'une, renvoie une erreur
    if (solutions.length === 0) {
      console.log("Error : No solution found");
      throw new Error("Error");
    } else if (solutions.length > 1) {
      console.log("Error : multiple solutions found.");
      throw new Error("Error");
    }

    // Sinon, récupère la solution pour la print
    let finalGrid = solutions[0];

    // Convertir la grille remplie en string
    return finalGrid.map((row) => row.join("")).join("\n");
  } catch (e) {
    return "Error";
  }
}

// Tests
module.exports = { crosswordSolver };
