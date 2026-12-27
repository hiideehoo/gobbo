export function state() {
    const array = ["is", "was", "will be"];
    let state = array[(Math.random() * (array.length - 1))];
    return state;
}