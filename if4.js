// wap to print largest among 2 numbers

num1=11
num2=15

if(num1>num2){
    console.log(`${num1} is greater than ${num2}`);
    

}

else if(num1==num2){
    console.log(`${num1} is equal to ${num2}`);
    
    
}
else{
        console.log(`${num2} is greater than ${num1}`);


}

console.log(num1>num2?"num1 is largest":num1<num2?"num2 is largest":"both numbers are equal");
