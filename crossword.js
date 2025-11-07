// ============ PARSER ============
// Objectif : Transformer la string du puzzle en tableau 2D exploitable

function parseGrid(puzzle) {
    // Étape 1 : Découper la string en lignes
    const lines = puzzle.trim().split('\n');
    // Exemple : "2001\n0..0\n1000\n0..0" → ['2001', '0..0', '1000', '0..0']

    // Vérifier que toutes les lignes ont la même longueur
    const width = lines[0].length;
    for (let line of lines) {
        if (line.length !== width) {
            throw new Error("Error");
        }
    }

    // Étape 2 : Transformer chaque ligne en tableau de caractères
    const grid = lines.map(line => line.split(''));
    // Exemple : '2001' → ['2', '0', '0', '1']

    // Vérifier que chaque caractère est valide
    // Dans un puzzle 2D : maximum 2 mots peuvent commencer à la même position
    // 0 = aucun mot commence, 1 = un mot commence, 2 = deux mots commencent
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            const char = grid[r][c];
            if (!(/[0-2.]/.test(char))) {
                throw new Error("Error"); // Seulement 0, 1, 2 ou . sont valides
            }
        }
    }

    return grid;
}


// etape 2 : verifier la validité du puzzle
function validateGrid(grid) {
    const rows = grid.length;// nombre de lignes
    const cols = grid[0].length;//nombres de colonnes 

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {

            const cell = grid[r][c];// recupère la cellule à la position (r,c)

            // Si c'est un point, on s'en fout
            if (cell === '.') continue;

            const expected = Number(cell);// combien de mots doivent commencer ici
            let count = 0;

            // Mot horizontal ?
            // On commence ici si on est au bord ou si à gauche c'est un point
            // ET si à droite ce n'est PAS un point
            if ((c === 0 || grid[r][c-1] === '.') && (c+1 < cols && grid[r][c+1] !== '.')) {
                count++;
            }

            // Mot vertical ?
            if ((r === 0 || grid[r-1][c] === '.') && (r+1 < rows && grid[r+1][c] !== '.')) {
                count++;
            }

            // Si le chiffre ne correspond pas → erreur
            if (count !== expected) throw new Error("Error60");
        }
    }
}

// etape 3 : identifier les positions des mots
function positionWords(grid) {
    const positions = [];// tableau pour stocker les positions des mots
    const rows = grid.length;// nombre de lignes
    const cols = grid[0].length;// nombre de colonnes
    let wordIndex = 1;// index des mots

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cell = grid[r][c];// recupère la cellule à la position (r,c)
            if (cell === '.') continue;// on s'en fout des points

            // Mot horizontal ?         
            if ((c === 0 || grid[r][c-1] === '.') && (c+1 < cols && grid[r][c+1] !== '.')) {
                positions.push({
                    index: wordIndex++,//stock le numéro du mot et l'incrémente
                    row: r, // ligne de départ
                    col: c, // colonne de départ
                    direction: 'H'// direction horizontale
                });
            }       
            // Mot vertical ?
            if ((r === 0 || grid[r-1][c] === '.') && (r+1 < rows && grid[r+1][c] !== '.')) {
                positions.push({index: wordIndex++, row: r, col: c, direction: 'V'});
            }
        }       
    }
    return positions;
}

// etape 4: verifier les correspodances des mots et des positions
function matchWords(positions, words) {
    if (positions.length !== words.length) {// verifie si le nombre de positions est égal au nombre de mots
        throw new Error("Error98");// sinon erreur
    }
    const matched = positions.map((pos, i) => ({// associe chaque position avec le mot correspondant
        index: pos.index,
        row: pos.row,
        col: pos.col,
        direction: pos.direction,
        word: words[i]
    }));
    return matched;
}   
// étape 5 : remplir la grille avec les mots
function fillGrid(grid, matchedWords) {// prend la grille et les mots associés aux positions
    for (let mw of matchedWords) {// pour chaque mot avec sa position / mw = matched word
        let r = mw.row;
        let c = mw.col;
        const word = mw.word;

        for (let i = 0; i < word.length; i++) {
            if (mw.direction === 'H') {
                if (grid[r][c + i] !== '.' && grid[r][c + i] !== word[i]) {
                    throw new Error("Error119"); // lettre incompatible BACKTRACKING A FAIRE 
                }
                grid[r][c + i] = word[i];
            } else { // direction V
                if (grid[r + i][c] !== '.' && grid[r + i][c] !== word[i]) {
                    throw new Error("Error124");
                }
                grid[r + i][c] = word[i];// remplit la grille avec la lettre du mot
            }
        }
    }
    return grid;
}

// fonction principale
function crosswordPuzzle(puzzle, words) {
    const grid = parseGrid(puzzle);            // étape 1
    validateGrid(grid);                        // étape 2
    const positions = positionWords(grid);     // étape 3
    const matchedWords = matchWords(positions, words); // étape 4
    const filledGrid = fillGrid(grid, matchedWords);   // étape 5

    // Convertir la grille remplie en string
    return filledGrid.map(row => row.join('')).join('\n');
}

const puzzle = `2001
0..0
1000
0..0`;

const words = ['casa', 'alan', 'anta', 'ciao'];

try {
    const result = crosswordPuzzle(puzzle, words);
    console.log(result);
} catch (e) {
    console.log(e.message);
}