function convert2DArrayToObjectArray(array) {

    return array.map(([key, value]) => ({[key]: value}))

}

function convertArrayOfObjectsToStrings(array) {
    return array.map(row => {
        const arraw = Object.entries(row).map(item => {
            const upperCaseLetter = item[0].charAt(0).toUpperCase() + item[0].slice(1)
            return `${upperCaseLetter}: ${item[1]}`
        })
        return arraw.join(", ")
    });
}

function concatenateStrings(array, leng) {
    return array.map(item => {
        if (item.length > leng) {
           let name = item.toString().substring(0, leng)
           return name + "..."
        }
        return item;
    })
}
const objects = [
    { name: "Alice", age: 30, city: "New York" },
    { name: "Bob", age: 25, city: "Los Angeles" },
]

console.log(convertArrayOfObjectsToStrings(objects))
