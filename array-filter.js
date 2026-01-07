function filterOutOddNumbers(numbers) {
    return numbers.filter(num => num % 2 === 0);
}

function filterObjectsByNameLength(names, len) {

    return names.filter(name => {
        return name.length <= len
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






console.log(compoundFilter([
        {
            code: "ABC123",
            category: "electronics",
            price: 75,
            location: "Store",
        },
        {
            code: "XYZ456",
            category: "clothing",
            price: 30,
            location: "Mall",
        },
        {
            code: "PQR789",
            category: "special items",
            price: 60,
            location: "Underground",
        },
        {
            code: "LMN012",
            category: "accessories",
            price: 90,
            location: "Street",
        },
    ]
));