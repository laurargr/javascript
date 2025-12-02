let getFirstElement = (arr) => {
    return Array.isArray(arr) ? arr[0] : arr.charAt(0);
};

let getLastElement = (arr) => {
    return Array.isArray(arr) ? arr[arr.length - 1] : arr.charAt(arr.length - 1);
};

let getElementAtIndex = (arr, index) => {
    return Array.isArray(arr) ? arr[index] : arr.charAt(index);
};

console.log(getFirstElement([1, 2, 3]));         // 1
console.log(getLastElement("Hello"));            // o
console.log(getElementAtIndex([10, 20, 30], 1)); // 20