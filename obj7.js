// Task
products=[
    {pid:100,pName:'apple',band:'5g',price:120000,display:'led'},
    {pid:101,pName:'samsaung',band:'5g',price:45000,display:'led'},
    {pid:102,pName:'blackberry',band:'4g',price:50000,display:'led'},
    {pid:103,pName:'nokia',band:'3g',price:1200,display:'lcd'},
    {pid:104,pName:'motorola',band:'4g',price:10000,display:'lcd'}
]

//1. print product name only-forEach
console.log("All Products:");

products.forEach(productDetails=>console.log(productDetails.pName)
)

//2. print all mobile details whose display is lcd-filter
console.log("                                         ");
console.log("All mobile details whose display is lcd");



products.filter(productDetails=>productDetails.display=="lcd").forEach(productDetails=>console.log(productDetails.pName)
)



//3. print 5g mobile phone name -filter
console.log("                                         ");
console.log("All 5g mobiles :")


products.filter(productDetails=>productDetails.band=="5g").forEach(productDetails=>console.log(productDetails.pName)
)


//4. sort mobile based on price -sort

console.log("                                         ");
console.log("sort mobiles based on price");

products.sort((a,b)=>a.price-b.price).forEach(productDetails=>console.log(`Product:${productDetails.pName} ,Price:${productDetails.price}`)
)


//5. print costly mobile -reduce

console.log("                                         ");
const costly= products.reduce((a,b)=>a.price>b.price?a:b)
console.log(`Costly mobile is ${costly.pName} and its price is ${costly.price}`);




//6. print low cost mobile-reduce
console.log("                                         ");

const cheap=products.reduce((a,b)=>a.price<b.price?a:b)
console.log(`Cheapest mobile is ${cheap.pName} and its price is ${cheap.price}`);
