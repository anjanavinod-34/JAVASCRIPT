// wap to reverse a num

 
var prompt = require('prompt-sync')();
var input = prompt('enter the number ');
var revNumber=" "

var num=input


while(num>0){

    let lastDigit=num%10
    revNumber += lastDigit
    num=Math.floor(num/10)
   
}

console.log(`reverse of ${input} is:${revNumber}`);

