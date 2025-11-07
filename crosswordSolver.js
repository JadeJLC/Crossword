// ============ PARSER ============
// Objectif : Transformer la string du puzzle en tableau 2D exploitable

function parseGrid(puzzle) {
  // Étape 1 : Découper la string en lignes
  const lines = puzzle.split('\n');
  console.log('Lignes après split:', lines);
  // Exemple : "2001\n0..0\n1000\n0..0" → ['2001', '0..0', '1000', '0..0']

  // Étape 2 : Transformer chaque ligne en tableau de caractères
  // .map() applique une fonction sur chaque élément du tableau
  const grid = lines.map(line => line.split(''));
  console.log('Grille après transformation:', grid);
  // Exemple : '2001' → ['2', '0', '0', '1']

  // Étape 3 : Calculer les dimensions
  const height = grid.length;         // Nombre de lignes
  const width = grid[0].length;       // Nombre de colonnes (largeur de la 1ère ligne)

  console.log(`Dimensions: ${height} lignes x ${width} colonnes`);

  // Retourner toutes les infos
  return { grid, height, width };
}

// ============ MAIN FUNCTION ============
function crosswordSolver(emptyPuzzle, words) {
  console.log('Puzzle reçu:', emptyPuzzle);
  console.log('Mots reçus:', words);
  console.log('\n--- Test du parser ---');
  parseGrid(emptyPuzzle);
}

// ============ TEST ============
const emptyPuzzle = `2001
0..0
1000
0..0`;

const words = ['casa', 'alan', 'ciao', 'anta'];

crosswordSolver(emptyPuzzle, words);
