let splitByDelimiter = (sentence, delimiter) => {
    return sentence.split(delimiter); 
}

let joinWithDelimiter = (wordsArray, delimiter) => {
    return wordsArray.join(delimiter);  
}

console.log(splitByDelimiter('One, Two, Three', ', '))
console.log(joinWithDelimiter(['Four', 'Five', 'Six'], '-*-'))
