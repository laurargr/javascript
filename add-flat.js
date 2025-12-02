const sumNestedArray = (arr) => {
    arr = arr.flat(Infinity);
    let result = 0;
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "number") {
            result += arr[i];
        }
    }   
    return result;
};

console.log(sumNestedArray([10, [5, "broken", 3], [[2, 4], "empty"]]))