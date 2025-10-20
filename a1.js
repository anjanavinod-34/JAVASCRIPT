var weekdays=["Monday","Tuesday","Wednesday"]

console.log(weekdays);

console.log(`type of array: ${typeof weekdays}`);

console.log(`first item of weekdays: ${weekdays[0]}`);

console.log(`total items in weekdays: ${weekdays.length}`);

console.log(`last item of weekdays: ${weekdays[weekdays.length-1]}`);


console.log("Display array items one by one:Normal for loop");
for(let index=0;index<weekdays.length;index++){
    console.log(weekdays[index]);
    
}


console.log("Display array items one by one: for-of loop");

for(let day of weekdays){
    console.log(day);
    
}


console.log("Display array items one by one:Normal for-in loop");

for(let index in weekdays)
{
    console.log(weekdays[index]);
    
}





console.log("adding values to existing array - push method");
weekdays.push("Thursday");

console.log("adding values to existing array - unshift method");
weekdays.unshift("Sunday");

console.log(weekdays);


console.log("array after applying pop method");
weekdays.pop()
console.log(weekdays);
console.log("array after applying shift method");
weekdays.shift()
console.log(weekdays);



















