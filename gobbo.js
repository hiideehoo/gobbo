const wordList = [
    {word: "Gobbo", weight: 0.0},
    {word: "wants", weight: 0.5},
    {word: "craves", weight: 0.5},
    {word: "pie", weight: 1.0},
    {word: "beer", weight: 1.0}
];

function select(arr) {
    return Math.floor(Math.random() * arr.length);
}

function generate() {
    let sentenceArr = [];
    let currentWeight = 0.0;

    for(let i = 0; i < 3; i++) {
        let newWord = wordList.filter((word) => (word.weight === currentWeight));
        currentWeight += 0.5;
        sentenceArr.push(newWord[select(newWord)].word);
    }

    sentenceArr.push('!');
    let a = sentenceArr.toString();
    let b = a.slice(0, (a.length - 2)) + a.slice(a.length - 1);
    let sentenceString = b.replaceAll(',', ' ');

    return sentenceString;
}

console.log(generate());