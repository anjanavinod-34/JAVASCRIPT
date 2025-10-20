// wap to print count of occurence of  a specific character in a  string
// input=Javascript Language countof "a":4




var prompt = require('prompt-sync')();
var input="Javascript Language"
var word=prompt('input a character')
var count=0
input.split("").forEach(char=>{char==word && count++})

console.log(`count of occurence of ${word} in  a ${input} is:${count}`);
