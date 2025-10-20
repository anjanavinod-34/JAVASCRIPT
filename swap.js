// wap to swap 2 numbers
// i/p:num1=10, num2=20
// o/p:num1=20, num2=10

// Algorithm
// 1.create a  new variable
// 2.assign num1 to new variable
// 3.assign num2 to num1
// 4.assign new variable to num2

var num1 = 10
var num2 = 20
var temp

console.log(`Before swapping :num1 = ${num1} ,num2 = ${num2}`);

temp=num1

num1=num2

num2=temp

console.log(`After swapping :num1 = ${num1} ,num2 = ${num2}`);



// without using temp
var num1=10
var num2=20

console.log(`Before swapping :num1 = ${num1} ,num2 = ${num2}`)

num1=num1+num2  //num1=30
num2=num1-num2  //num2=10
num1=num1-num2  //num1=20


console.log(`After swapping :num1 = ${num1} ,num2 = ${num2}`);








