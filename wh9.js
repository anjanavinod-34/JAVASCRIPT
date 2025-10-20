//wap to check a 3 digit number is armstrong or not 
// armstrong number  if the input(153 = 1^3+5^3+3^3) cube of its digit

var prompt = require('prompt-sync')();
var input = prompt('enter the number ');

var num=input
var cubesum=0

while(num>0){
    let lastdigit=num%10
    cubesum+=lastdigit**3
    num=Math.floor(num/10)

}

console.log(`sum of cubes of each digit of ${input} is ${cubesum}`);


console.log(cubesum==input?"number is armstrong":"Number is not an armstrong number");

