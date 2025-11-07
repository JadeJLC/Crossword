const { crosswordSolver } = require("./crosswordSolver.js");

// TESTS

// Fonction pour comparer les résultats
function runTest(testName, puzzle, words, expected) {
  console.log(`${testName}`);
  const result = crosswordSolver(puzzle, words);

  if (result === expected) {
    console.log(result);
    console.log("✅ Réussi");
  } else {
    console.log("❌ Raté");
    console.log("Attendu:");
    console.log(expected);
    console.log("\nObtenu:");
    console.log(result);
  }
}

// --------- Tests de l'audit
// Test 1 - Grille 4x4 casa (valide)
const auditPuzzle1 = "2001\n0..0\n1000\n0..0";
const auditWords1 = ["casa", "alan", "ciao", "anta"];
const auditExpected1 = `casa
i..l
anta
o..n`;

runTest(
  "Lancement des tests : \nAudit - Test 1 (4x4 casa)",
  auditPuzzle1,
  auditWords1,
  auditExpected1
);

// Test 2 - Grille complexe summer (valide)
const auditPuzzle2 = `...1...........
..1000001000...
...0....0......
.1......0...1..
.0....100000000
100000..0...0..
.0.....1001000.
.0.1....0.0....
.10000000.0....
.0.0......0....
.0.0.....100...
...0......0....
..........0....`;
const auditWords2 = [
  "sun",
  "sunglasses",
  "suncream",
  "swimming",
  "bikini",
  "beach",
  "icecream",
  "tan",
  "deckchair",
  "sand",
  "seaside",
  "sandals",
];
const auditExpected2 = `...s...........
..sunglasses...
...n....u......
.s......n...s..
.w....deckchair
bikini..r...n..
.m.....seaside.
.m.b....a.a....
.icecream.n....
.n.a......d....
.g.c.....tan...
...h......l....
..........s....`;

runTest(
  "\nAudit - Test 2 (complexe summer)",
  auditPuzzle2,
  auditWords2,
  auditExpected2
);

// Test 3 - Grille complexe food (valide)
const auditPuzzle3 = `..1.1..1...
10000..1000
..0.0..0...
..1000000..
..0.0..0...
1000..10000
..0.1..0...
....0..0...
..100000...
....0..0...
....0......`;
const auditWords3 = [
  "popcorn",
  "fruit",
  "flour",
  "chicken",
  "eggs",
  "vegetables",
  "pasta",
  "pork",
  "steak",
  "cheese",
];
const auditExpected3 = `..p.f..v...
flour..eggs
..p.u..g...
..chicken..
..o.t..t...
pork..pasta
..n.s..b...
....t..l...
..cheese...
....a..s...
....k......`;

runTest(
  "\nAudit - Test 3 (complexe food)",
  auditPuzzle3,
  auditWords3,
  auditExpected3
);

// Test 4 - Grille complexe summer (valide 2)
const auditPuzzle4 = `...1...........
..1000001000...
...0....0......
.1......0...1..
.0....100000000
100000..0...0..
.0.....1001000.
.0.1....0.0....
.10000000.0....
.0.0......0....
.0.0.....100...
...0......0....
..........0....`;
const auditWords4 = [
  "sun",
  "sunglasses",
  "suncream",
  "swimming",
  "bikini",
  "beach",
  "icecream",
  "tan",
  "deckchair",
  "sand",
  "seaside",
  "sandals",
].reverse();
const auditExpected4 = `...s...........
..sunglasses...
...n....u......
.s......n...s..
.w....deckchair
bikini..r...n..
.m.....seaside.
.m.b....a.a....
.icecream.n....
.n.a......d....
.g.c.....tan...
...h......l....
..........s....`;

runTest(
  "\nAudit - Test 4 (complexe summer reverse)",
  auditPuzzle4,
  auditWords4,
  auditExpected4
);

// Test 5 - Mauvais nombre de mots
const auditPuzzle5 = "2001\n0..0\n2000\n0..0";
const auditWords5 = ["casa", "alan", "ciao", "anta"];
auditExpected5 = `Error`;

runTest(
  "\nAudit - Test 5 (mauvais nombre de mots)",
  auditPuzzle5,
  auditWords5,
  auditExpected5
);

// Test 6 - Chiffre invalide dans la grille
const auditPuzzle6 = "0001\n0..0\n3000\n0..0";
const auditWords6 = ["casa", "alan", "ciao", "anta"];
auditExpected6 = `Error`;

runTest(
  "\nAudit - Test 6 (chiffre invalide dans la grille)",
  auditPuzzle6,
  auditWords6,
  auditExpected6
);

// Test 7 - Mots qui se répètent
const auditPuzzle7 = "2001\n0..0\n1000\n0..0";
const auditWords7 = ["casa", "casa", "ciao", "anta"];
auditExpected7 = `Error`;

runTest(
  "\nAudit - Test 7 (mot en double)",
  auditPuzzle7,
  auditWords7,
  auditExpected7
);

// Test 8 - Puzzle vide
const auditPuzzle8 = "";
const auditWords8 = ["casa", "alan", "ciao", "anta"];
auditExpected8 = `Error`;

runTest(
  "\nAudit - Test 8 (puzzle vide)",
  auditPuzzle8,
  auditWords8,
  auditExpected8
);

// Test 9 - Format Invalide (Grille)
const auditPuzzle9 = 123;
const auditWords9 = ["casa", "alan", "ciao", "anta"];
auditExpected9 = `Error`;

runTest(
  "\nAudit - Test 9 (format invalide - grille)",
  auditPuzzle9,
  auditWords9,
  auditExpected9
);

// Test 10 - Format Invalide (mots)
const auditPuzzle10 = "";
const auditWords10 = 123;
auditExpected10 = `Error`;

runTest(
  "\nAudit - Test 10 (format invalide - mots)",
  auditPuzzle10,
  auditWords10,
  auditExpected10
);

// Test 11 - Aucune solution
const auditPuzzle11 = "2001\n0..0\n1000\n0..0";
const auditWords11 = ["aaab", "aaac", "aaad", "aaae"];
auditExpected11 = `Error`;

runTest(
  "\nAudit - Test 11 (Aucune solution)",
  auditPuzzle11,
  auditWords11,
  auditExpected11
);

//  Test 12 - Mots contenant un chiffre
const auditPuzzle12 = `2001
0..0
1000
0..0`;

const auditWords12 = ["casa", "alan", "ci4o", "anta"];
const auditExpected12 = `Error`;

runTest(
  "\nBonus - Test 12 (mot contenant un chiffre)",
  auditPuzzle12,
  auditWords12,
  auditExpected12
);

//  Test 13 : Mot contenant un tiret
const auditPuzzle13 = `10000000000`;

const auditWords13 = ["arc-en-ciel"];

const auditExpected13 = `arc-en-ciel`;

runTest(
  "\nBonus - Test 13 (mot contenant un tiret)",
  auditPuzzle13,
  auditWords13,
  auditExpected13
);

//  Test 14 : Lignes de longueurs différentes
const auditPuzzle14 = `2001
0..0
100
0..0`;

const auditWords14 = ["casa", "alan", "ciao", "anta"];

const auditExpected14 = `Error`;

runTest(
  "\nBonus - Test 14 (lignes de longueurs différentes)",
  auditPuzzle14,
  auditWords14,
  auditExpected14
);

// Test 15 : Solutions multiples
const auditPuzzle15 = "2000\n0...\n0...\n0...";
const auditWords15 = ["abba", "assa"];
const auditExpected15 = `Error`;

runTest(
  "\nAudit - Test 15 (solutions multiples)",
  auditPuzzle15,
  auditWords15,
  auditExpected15
);

console.log("\n\n");
console.log("    Tests terminés !");
