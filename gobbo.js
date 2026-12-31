const wordList = [
    // {word: "Gobbo", tag: "begin", neighbor: ["verb"]},

    // {word: "wants", tag: "verb", neighbor: ["noun"]},
    // {word: "craves", tag: "verb", neighbor: ["noun"]},
    // {word: "loves", tag: "verb", neighbor: ["noun"]},

    // {word: "pie", tag: "noun", neighbor: ["end"]},
    // {word: "beer", tag: "noun", neighbor: ["end"]},
    // {word: "you", tag: "noun", neighbor: ["end"]},

    {word: "Gobbo", tag: "begin", neighbor: "verb"},

    {word: "wants", tag: "verb", neighbor: "noun"},
    {word: "craves", tag: "verb", neighbor: "noun"},
    {word: "loves", tag: "verb", neighbor: "noun"},

    {word: "pie", tag: "noun", neighbor: "end"},
    {word: "beer", tag: "noun", neighbor: "end"},
    {word: "you", tag: "noun", neighbor: "end"},

    {word: ".", tag: "end", neighbor: null},
    {word: "!", tag: "end", neighbor: null},
    {word: "?", tag: "end", neighbor: null}
];

function select(arr) {
    return Math.floor(Math.random() * arr.length);
}

function generate() {
    let sentenceArr = [];
    let weight = "begin";

    do {
        let selection = wordList.filter((word) => (word.tag === weight));
        // console.log(selection);
        let word = selection[select(selection)];
        // console.log(word.neighbor[0]);
        weight = word.neighbor;
        // console.log(weight);
        sentenceArr.push(word.word);
    } while (weight !== null);

    let a = sentenceArr.toString();
    let b = a.slice(0, (a.length - 2)) + a.slice(a.length - 1);
    let sentenceString = b.replaceAll(',', ' ');

    return sentenceString;
}

console.log(generate());

// console.log(wordList[0].neighbor[0]);