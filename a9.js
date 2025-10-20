const numArray=["mini","mili","rini","dini","sini"]

// is mili is in the given array



console.log(numArray.some(item=>item=="mili")?"yes":"no");
// rather than using some in these cases where we only have to check if the item is p or not can use "INCLUDES"
console.log(`is mili is in the given array :${numArray.includes("mili")?"yes":"no"}`);


// display index of mili
console.log(`index of mili:${numArray.indexOf("mili")}`);


// delete mili


numArray.splice(numArray.indexOf("mili"),1)
console.log(numArray);



// combine to array
const addArray=["dili","chili"]
numArray.concat(addArray)
console.log(numArray.concat(addArray)
);


// convert an array to string usinh join(,)
console.log(numArray.join(" ,"));


