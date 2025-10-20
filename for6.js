// wap to find gcd/hcf of 2 numbers
// gcd(4,12)=4

// 4:1 2 4
// 12:1 2 3 4 6 12
// if we have 2 numbers it max gcd value will be the value 
// less than or equal to the smallest value among the numbers

var prompt = require('prompt-sync')();
var num1 = prompt('input first number: ');
var num2 = prompt('input second number: ');

var gcd=1

if(num1>num2){
    for(let i=1;i<=num2;i++){
        if(num1%i==0 &&num2%i==0)
        {
            gcd=i
        }
    }
}



else{
    for(let i=1;i<=num1;i++){
        if(num1%i==0 &&num2%i==0)
        {
            gcd=i
        }
    }
}

console.log(`GCD(${num1},${num2}) = ${gcd}`);





