// wap to print the second largest number amomg 3 unique numbers and print it in ascending order


var num1=20
var num2=30
var num3=10

// num1 is largest (assume))

if(num1>num2 && num1>num3){
    // num1 largest

    if(num2>num3)
{
    console.log("second largest num2");
    console.log(`Ascending order:${num3},${num2},${num1} `);
    
    
}
else{
    console.log("second largest num3");
    console.log(`Ascending order:${num2},${num3},${num1} `);

}
}


// num2 is largest (assume))

if(num2>num1 && num2>num3){
    // num2 largest

    if(num1>num3)
{
    console.log("second largest num1");
    console.log(`Ascending order:${num3},${num1},${num2} `);
    
    
}
else{
    console.log("second largest num3");
    console.log(`Ascending order:${num1},${num3},${num2} `);

}
}


// num3 is largest (assume))

if(num3>num1 && num3>num2){
    // num3 largest

    if(num1>num2)
{
    console.log("second largest num1");
    console.log(`Ascending order:${num2},${num1},${num3} `);
    
    
}
else{
    console.log("second largest num2");
    console.log(`Ascending order:${num1},${num2},${num3} `);

}
}

