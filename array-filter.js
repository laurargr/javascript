function filterOutOddNumbers(numbers) {
    return numbers.filter(num => num % 2 === 0);
}

function filterObjectsByNameLength(names, len) {

    return names.filter(row => {
        return row.name.length <= len
    });
}

function compoundFilter(products) {
 return products.filter(p => {
     if (p.code.length <= 5) return false
     if (p.category.includes("special")) return false
     if (p.price < 50) return false
     if (p.location === "Underground") return false

     return true
 })
}

