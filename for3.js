// wap to print factorial using for loop

var prompt = require('prompt-sync')();
var input = prompt('input any number: ');

var fact=1


for(let i=1;i<=input;i++)
{

    fact=fact*i

}
console.log(`factorial of ${input} is ${fact}`);
