let makeLauder = (sentence) => {
    return sentence.toUpperCase();
}
let makeQuieter = (sentence) => {
    return sentence.toLowerCase();
}

console.log(makeLauder("Hello, World!"));
console.log(makeQuieter("Hello, World!"));