const mathObj = {
    abs : (number) => {
        return Math.abs(number);
    }, 
    isEven : (number) => {
        return number % 2 === 0? true : false;
    },
    isOdd : (number) => {
        return number % 2 !== 0? true : false;
    },
    isStrictlyPositive : (number) => {
        return number > 0 ? true : false;
    },
    min : (a, b) => {
        return a < b ? a : b;
    },
    max : (a, b) => {
        return a > b ? a : b;
    }   
};
