// wap to print "fizz" if the number is divisble by 3,"buzz" if number is divisible by 5 and "fizzbuzz" if number is divisible by 15

// here 15 is factor of 5 and 3 so first check 15 then 3,5
 var num=45

if(num%15==0){
    console.log("FIZZBUZZ");   
}

else if(num%5==0){
    console.log("BUZZ");
    
}

else if(num%3==0){
    console.log("FIZZ");
    
}
else{
    console.log("Try with another number");
    
}
