// duplicate numbers


 
duplicateArray=[10,20,30,20,40,30]
 

for(let index=0;index<duplicateArray.length;index++){
     for(let i=index+1;i<duplicateArray.length;i++){

        if(duplicateArray[index]==duplicateArray[i])
        {
            console.log(duplicateArray[i]);
            break
            
        }


    }

}


