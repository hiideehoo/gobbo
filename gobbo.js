const wordList = [
    {word: "Gobbo", weight: 0.0, pull: 0.5},
    {word: "wants", weight: 0.5, pull: 0.5},
    {word: "craves", weight: 0.5, pull: 0.5},
    {word: "loves", weight: 0.5, pull: 0.5},
    {word: "pie", weight: 1.0, pull: 100.0},
    {word: "beer", weight: 1.0, pull: 100.0},
    {word: "you", weight: 1.0, pull: 100.0}
];

function select(arr) {
    return Math.floor(Math.random() * arr.length);
}

function generate() {
    let sentenceArr = [];
    let currentWeight = 0.0;

    do {
        let selection = wordList.filter((word) => (word.weight === currentWeight));
        let word = selection[select(selection)];
        currentWeight += word.pull;
        sentenceArr.push(word.word);
    } while (currentWeight < 100.0);

    sentenceArr.push('!');
    let a = sentenceArr.toString();
    let b = a.slice(0, (a.length - 2)) + a.slice(a.length - 1);
    let sentenceString = b.replaceAll(',', ' ');

    return sentenceString;
}

console.log(generate());