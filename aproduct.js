//[id,name,price,stock]
products=[
    [1,'hide and seek',50,20],
    [2,'lays',20,80],
    [3,'oreo',40,100],
    [4,'parleG',25,0],
    [5,'tiger',20,30],
    [6,'unibic',60,20],
    [7,'good day',70,20]
]

//1. display all product name

console.log('-----------------');
products.forEach(item =>console.log(item[1]))







//2. display product whose price < Rs.50

console.log('-----------------');

products.filter(item=>item[2]<50).forEach(item=>console.log(`product:${item[1]} with price:${item[2]}`)
)






//3. print price of oreo

console.log('-----------------');
const oreoDetails=products.find(item=>item[1]=="oreo")
console.log(`The price of ${oreoDetails[1]} is ${oreoDetails[2]}`)


//4. print costly product name

console.log('-----------------');
let costlyProduct= products.reduce((prev,curr)=>prev[2]>curr[2]?prev:curr)
console.log(`costly product is ${costlyProduct[1]} with price:${costlyProduct[2]}`);






//5. display out of stock product

console.log('-----------------');
products.filter(item=>item[3]==0).forEach(item=>console.log(`Out of Stock product is:${item[1]}`)
)


//6. sort products based on stock in decsending order
console.log('sort products based on stock in decsending order');
console.log('-----------------');

products.sort((a,b)=>b[3]-a[3]).forEach(item=>console.log(`product:${item[1]} with stock:${item[3]}`)
)

//7. print product having maximum available stock
let maxStock=products.reduce((prev,curr)=>prev[3]>curr[3]?prev:curr)
console.log(`product having maximum available stock is:${maxStock[1]} with stock:${maxStock[3]}`);



console.log('-----------------');

//8. is there any product can be purchased by Rs. 10

console.log(`Is there any product can be purchased by Rs. 10: ${products.some(item=>item[2]<=10)?'yes':'no'}`)



//9. Is there any product in the range of 10 to 30
console.log('-----------------');
console.log(`Is there any product can be purchased in the range of 10 to 30 : ${products.some(item=>item[2]>=10 && item[2]<=30)?'yes':'no'}`)
// item[2]>=10 && item[2]<=30




//10. print all products in the range of 10 to 30
console.log('print all products in the range of 10 to 30');
products.filter(item=>item[2]>=10 && item[2]<=30).forEach(item=>console.log(`${item[1]} with price:${item[2]}`))

 



