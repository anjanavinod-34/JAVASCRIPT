const numArray=[1,20,3,40,50,60]
// display all the numbers > 30

console.log(numArray.filter(num => num>30)
);
// display all even numbers

console.log("even numbers in the array are:");


console.log(numArray.filter(num=>num%2==0));


// display square of each numbers of the given array

console.log("display square of each numbers of the given array");

console.log(numArray.map(num=>num**2)
);

// display largest among the numbers

console.log(`largest:${numArray.reduce((prev,curr)=>prev>curr?prev:curr)}`);


// display largest among the numbers
console.log(`smallest:${numArray.reduce((prev,curr)=>prev<curr?prev:curr)}`);

// total sum of all numbers
console.log(`total:${numArray.reduce((prev,curr)=>prev+curr)}`);





