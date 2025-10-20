// factorial using recursion


const factorial=(num)=>{

    if(num==1){
        return 1
    }
    return num*factorial(num-1)
}

console.log(`6! = ${factorial(6)}`);
