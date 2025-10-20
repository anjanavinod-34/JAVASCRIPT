// 1
// 2 3
// 4 5 6
// 7 8 9 10


 var num=1
for(let row=1;row<=4;row++){
    let rowContent=""
   
   

    for(col=1;col<=row;col++){
        rowContent+=num +" "
        num++

    }
    console.log(rowContent);
    
}