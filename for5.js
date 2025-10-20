// wap to print a number is prime or not 

var prompt = require('prompt-sync')();
var num = prompt('input any number: ');
var isPrime=true

for(let i=2;i<=num/2;i++){
    if(num%i==0){

        isPrime=false
        break
    }
    
}

console.log(isPrime?"PRIME NUMBER":"NOT A PRIME NUMBER");
