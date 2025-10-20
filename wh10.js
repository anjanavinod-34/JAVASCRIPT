// predict output

//  input:  2   3    4     5

    //   12*2  123*3 1234*4 12345*5

// output: 24   369  4936    

var prompt = require('prompt-sync')();
var input = prompt('input any number: ');

var num=1
var str=" "

while(num<=input){
    str+=num
    num++   

}
console.log(`input:${input}`);
console.log(`output:${str*input}`);



