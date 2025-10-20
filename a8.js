// numArray=[
//     [10,20],[30,40],[50,60]
// ]
 
// // display all numbers greater than 40 (nested array)  

// for( let subArray of numArray){
//     for( let num of subArray){


//        if(num>40){
//         console.log(num);
//        }
       

//     }
        
    
// }







// display squares of numbers as new  array

// numArray.forEach(item=>console.log(item**2)
// )

// ///////////////
// display all numbers greater than 40 using dim redn 



numArray=[
    [10,20],[30,40],[50,60]       
]

// here we have  a 2d array

console.log(numArray.flat(1).filter(num=>num>40))


// display square of numbers
console.log(numArray.flat().map(num=>num*2)
);




