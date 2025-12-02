const getValueFromKey = (obj, key) => {
    return obj[key];
}
const addKeyValuePairs = (obj1, obj2) => {
    obj1={...obj1, ...obj2};
    return obj1;
}

const location = {
  city: 'Tallinn',
  country: 'Estonia',
}


console.log(getValueFromKey(location, 'city'))
console.log(getValueFromKey(location, 'continent'))

console.log(addKeyValuePairs(location, { airports: ['TLL']}))
console.log(addKeyValuePairs(location, { highestElevation: 64 }))