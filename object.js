export function object() {
    const array = ["mom", "mug", "treasure", "wallet", "mead", "diaper"];
    let object = array[(Math.random() * (array.length - 1))];
    return `'s ${object}`;
}