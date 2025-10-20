// check a number 2 is present or not

numArray=[10,23,45,89,2,8,18]

 var searchKey=20
 var isFound=false
 var count=0
 console.log("Linear Search");
 
for(let num of numArray){
    count++
    if(searchKey==num){
        isFound=true
        break;
        
        
    }
}

console.log(`Execution Time:${count}`);

console.log(isFound?"FOUND":"NOT FOUND");





