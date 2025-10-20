
var prompt = require('prompt-sync')();
var expr = prompt('input your arithmetic expression: ');

try{
    const result=eval(expr)
    console.log(`Result:${result}`);
}
catch(err){
    // console.log(err);
    console.log("invalid expression");
    
    

}
    
console.log("Task Completed");
