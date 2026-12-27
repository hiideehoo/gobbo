export function adjective() {
    const array = ["happy", "sad", "empty", "full"];
    let adjective = array[(Math.random() * (array.length - 1))];
    return adjective;
}