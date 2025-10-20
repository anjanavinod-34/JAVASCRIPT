// wap to find factorial of a number 5!=5x4x3x2x1

var prompt = require('prompt-sync')();

var num = prompt('enter your number ');


var i=1
var fact=1

while(i<=num)

{
  
    fact*=i;
    i++;

}
console.log(fact);
