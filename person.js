createPerson = (a, b, c) => {
    const person = {
        firstName: a,
        lastName: b,
        age: c
    };
    return person;
}
console.log(createPerson("Laura", "Ribeiro", 30));