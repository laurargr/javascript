function getTotalFromShoppingBasket(arr) {

    const value = arr.map(x => x.price)
    return value.reduce((acc, x) => acc + x, 0)
}

function getAverageAge(arr) {
    const a = arr.map(x => x.age)
    return a.reduce((acm, cv) => acm + cv / (a.length),0)
}

function concatenateObjects(arr) {
    return arr.reduce((acc, { key, value }) => {
        if (!acc[key]) {
            acc[key] = [];
        }
        acc[key].push(value);
        return acc;
    }, {});
}


