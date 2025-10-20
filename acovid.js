//[ no,district,+ve cases,death rate,curred rate,1st dose vaccine,2nd dose vaccine]
covid_data = [
    [1,'Ernakulam',34000,2000,23000,20000,2000],
    [2,'Idukki',14000,3000,25000,30000,1000],
    [3,'Thrissur',24000,4000,33000,24000,2500],
    [4,'Pathanamthitta',20000,2000,45000,22000,1500],
    [5,'Kozhikode',44000,5000,12000,21000,500],
    [6,'Palakkad',12000,1000,20000,23000,3400],
    [7,'Kottayam',27000,1500,27000,14000,1000],
    [8,'Kollam',14000,2500,25000,18000,2700]

]

//1. district having Highest +ve case 
// covid_data.sort((a,b)=>b[2]-a[2])

// var highest=covid_data[0];
// console.log(`District: ${highest[1]} ,No. of +ve cases:${highest[2]}`);

const DangerZone=covid_data.reduce((prev,curr)=>prev[2]>curr[2]?prev:curr)
console.log(`District: ${DangerZone[1]} ,count of positive caes:${DangerZone[2]}`);











//2. district having Highest 1st dose vaccine

// covid_data.sort((a,b)=>b[5]-a[5])

// var highDose=covid_data[0];
// console.log(`District: ${ highDose[1]} ,Highest first dose vaccine:${ highDose[5]}`);


const highDose=covid_data.reduce((prev,curr)=>prev[5]>curr[5]?prev:curr)
 console.log(`District: ${ highDose[1]} ,Highest first dose vaccine:${ highDose[5]}`);











//3. district having lowest death rate


// var lowDeath=covid_data[0];
// for( let data of covid_data)
// {
//     if(data[3]<lowDeath[3])
//     {
//         lowDeath=data
//     }
// }

//     console.log(`District: ${ lowDeath[1]} ,Lowest death rate:${ lowDeath[3]}`);


const lowDeath=covid_data.reduce((prev,curr)=>prev[3]<curr[3]?prev:curr)
console.log(`District: ${ lowDeath[1]} ,Lowest death rate:${ lowDeath[3]}`);









//4. sort data with +ve case in descending order

console.log("                                               ");

covid_data.sort((a,b)=>b[2]-a[2]);
console.log("data sorted with +ve case in descending order ");

covid_data.forEach(data=>console.log(data));

// or 

covid_data.sort((a,b)=>b[2]-a[2]).forEach(data=>console.log(`District:${data[1]},count:${data[2]}`));


        console.log("                                  ");


//5a. is  any district with +ve cases > 15000
//         console.log("                                  ");

// covid_data.filter(data=>data[2]>15000).forEach(data=>console.log(`District:${data[1]}, positive cases:${data[2]}`));

// applying  some to return boolean value atleast(one)

console.log(`Is there any districts that has +ve values >15000: ${covid_data.some(data=>data[2]>15000)?'yes':'no'}`);



//5b. is  all district with +ve cases > 15000




// applying every to return boolean value if all satisfies


console.log(`Is all districts that has +ve values >15000: ${covid_data.every(data=>data[2]>15000)?'yes':'no'}`);





//6. sort data with 1st dose vaccine
// console.log("                                     ");

// covid_data.sort((a,b)=>b[5]-a[5])
// covid_data.forEach(data=>console.log(data));

console.log("                                      ");

console.log(covid_data.sort((a,b)=>b[5]-a[5]).forEach(data=>console.log(`District:${data[1]},count of 1st dose vaccine:${data[5]}`))
);













//7. Print Thrissur details

// covid_data.filter(data=>data[1]=="Thrissur").forEach(data=>console.log(`In Thrissur:  +ve cases:${data[2]},death rate:${data[3]},curred rate:${data[4]},1st dose vaccine:${data[2]},2nd dose vaccine:${data[6]}`));

let Details=covid_data.find(data=>data[1]=="Thrissur")

    
console.log(`THRISSUR DETAILS:
             +ve cases:${Details[2]}
             death rate:${Details[3]}
             curred rate:${Details[4]}
             1st dose vaccine:${Details[5]}
             2nd dose vaccine:${Details[6]}`);



console.log( "                      ");


//8. Print total number of positive cases

// var  positiveCases=0

// for(let data of covid_data){
//   positiveCases+= data[2]
// }

// console.log(`The number of positive cases:${positiveCases}`);


// applying reduce

console.log(`Total number of positive cases:${covid_data.map(data=>data[2]).reduce((prev,curr)=>prev+curr)}`);








//9. Print total number of curred cases

// var  curredCases=0

// for(let data of covid_data){
//   curredCases+= data[4]
// }

// console.log(`The number of curred cases:${curredCases}`);




console.log(`Total number of curred cases:${covid_data.map(data=>data[4]).reduce((prev,curr)=>prev+curr)}`);



//10. Print curred cases in Idukki

// for(let data of covid_data){
//     if(data[1]=="Idukki")
//     {
//         console.log("                                  ");
        
//         console.log(` district: ${data[1]} `)
//        console.log(`The number of curred cases in Idukki :${data[4]}`);

               
//     }
// }


let idukkiDetails=covid_data.find(data=>data[1]=="Idukki")
console.log(`Curred Cases in Idukki:${idukkiDetails[4]}`);






