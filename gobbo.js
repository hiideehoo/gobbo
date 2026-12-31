const wordList = [
    {word: "Gobbo", tag: "begin", neighbor: ["verb", "relation"]},

    {word: "mother", tag: "relation", neighbor: ["verb"]},
    {word: "wife", tag: "relation", neighbor: ["verb"]},

    {word: "wants", tag: "verb", neighbor: ["noun"]},
    {word: "craves", tag: "verb", neighbor: ["noun"]},
    {word: "loves", tag: "verb", neighbor: ["noun"]},

    {word: "pie", tag: "noun", neighbor: ["end"]},
    {word: "beer", tag: "noun", neighbor: ["end"]},
    {word: "you", tag: "noun", neighbor: ["end"]},

    {word: ".", tag: "end", neighbor: [null]},
    {word: "!", tag: "end", neighbor: [null]},
    {word: "?", tag: "end", neighbor: [null]}
];

function select(arr) {
    return Math.floor(Math.random() * arr.length);
}

function rng(object) {
    let neighborhood = wordList.filter((word) => (object.neighbor.includes(word.tag))); // produces list of all possible neighbors
    if(neighborhood.length > 0) {
        let random = neighborhood[select(neighborhood)]; // chooses one word out of the selection
        let output = random.tag; // takes tag from that selection
        return output;
    } else {
        return null;
    }
}

function generate() {
    let sentenceArr = [];
    let weight = "begin";

    do {
        let choices = wordList.filter((word) => (word.tag === weight));
        let selection = choices[select(choices)];
        weight = rng(selection);
        if(selection.tag === "relation" || selection.tag === "possession") {
            sentenceArr.push(`'s`);
        }
        sentenceArr.push(selection.word);
    } while (weight !== null);

    let a = sentenceArr.toString();
    let b = a.slice(0, (a.length - 2)) + a.slice(a.length - 1);
    let c = b.replaceAll(",'", "'");
    let sentenceString = c.replaceAll(',', ' ');

    return sentenceString;
}

console.log(generate());