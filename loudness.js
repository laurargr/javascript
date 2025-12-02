let makeLouder = (sentence) => {
    return sentence.toUpperCase();
}
let makeQuieter = (sentence) => {
    return sentence.toLowerCase();
}

console.log(makeLouder("Hello, World!"));
console.log(makeQuieter("Hello, World!"));