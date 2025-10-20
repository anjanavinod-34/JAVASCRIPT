// wap to check a number is palindrome or not

var prompt = require('prompt-sync')();
var input = prompt('enter the number ');
var rev=""


var num=input

while(num>0){
    let lastdigit=num%10
    rev+= lastdigit
    num=Math.floor(num/10)

}

console.log(input==rev?"palindrome":"not palindrome")