const sentence="Hi all,welcome to MERN Stack Class"  

console.log(`Total character in sentence:${sentence.length}`);

console.log(`Substring of  a sentence:${sentence.substring(0,11)}`);

console.log(`Slice of sentence:${sentence.slice(0,-1)}`);


// by applying slicing from 0 to -1 it will remove the last char from the string 

console.log(`To upperCase:${sentence.toUpperCase()}`);

console.log(`To upperCase:${sentence.toLowerCase()}`);


// is sentence starts with "Hi"
console.log(`is sentence starts with "Hi": ${sentence.startsWith("Hi")?"yes":"No"}`);


// is sentence ends with "class"
console.log(`is sentence starts with "class": ${sentence.endsWith("class")?"yes":"No"}`);


// trim()

const data="              Trim  Data             "
console.log(`Total characters in data:${data.length}`);
console.log(`Total characters in data after trim:${data.trim().length}`);

// includes

console.log(`Is "welcome" is in sentence:${sentence.includes("welcome")?"yes":"no"}`);
console.log("Sentence after splitting with space");
console.log(sentence.split(" "));













