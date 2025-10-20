const sentence= "Hello Hi all Hello welcome"
// wap to display count of each word in the given sentence 
// output=Hello:2,Hi:1,all:1,welcome:1

// create an empty object for output
// split string into array of words,get each word from array 
// check word is in output in object
// if present,update the value of the  word key by 1
// if not present ,we have to insert word into output object as its key, and value as 1

console.log(sentence);

const output={}

sentence.split(" ").forEach(word=>output.hasOwnProperty(word)?output[word]+=1:output[word]=1)
console.log(`Word count of sentence:`);
console.log(output);


    