// wap to print all vowels from given word
// input:apple output: a e


// create an array for vowels
// check each item from the array includes in the input
// if present then display


var prompt = require('prompt-sync')();
var input = prompt('input any word: ');

vowelArray=['a','e','i','o','u']


// split the array or the word ,then check whether each string in word is in vowelArray

console.log(input.split(""));
console.log(`vowels are:${vowelArray.filter(char=>input.toLowerCase().includes(char))}`);









