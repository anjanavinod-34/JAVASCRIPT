// check a number 2 is present or not

numArray=[10,23,45,89,2,8,18]

 var searchKey=20
 var isFound=false
 var count=0
 numArray.sort((a,b)=>a-b)
 var low=0
 var up=numArray.length
 console.log("Binary Search");
 
while(low<=up){
    
    const mid=Math.floor(low+up/2)
    count++
    if(searchKey==numArray[mid]){
        isFound=true
        break;
        
        
    }

    else if(numArray[mid]>searchKey)
    {
        up=mid-1
    }

    else{
        low=mid+1
    }
}

console.log(`Execution Time:${count}`);

console.log(isFound?"FOUND":"NOT FOUND");
