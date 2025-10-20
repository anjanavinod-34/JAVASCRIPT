// [ id,name,designation,location,salary,experience]
employee = [
    [1000,'Neel','developer','kochi',25000,3],
    [1001,'Max','tester','TVM',15000,2],
    [1002,'Maxwell','QA','kochi',35000,4],
    [1003,'Vyom','QA','kochi',45000,5],
    [1004,'Laisha','tester','TVM',55000,7],
    [1005,'Aahan','developer','TVM',15000,1],
    [1006,'Aahil','QA','kochi',20000,2],
    [1007,'Shayan','developer','kochi',30000,3],
    [1008,'Nihaan','developer','TVM',25000,3]
]
// employee with highest salary
const highestSalary=employee.reduce((prev,curr)=>prev[4]>curr[4]?prev:curr);
console.log(`Highest Salaried Employee is ${highestSalary[1]} with Salary:${highestSalary[4]}`);



// employee with smallest salary
const lowSalary=employee.reduceRight((prev,curr)=>prev[4]<curr[4]?prev:curr);
console.log(`Lowest Salaried Employee is ${lowSalary[1]} with Salary :${lowSalary[4]}`);



// employees  total salary

// let total=employee.reduce((prev,curr)=>prev+curr[4],0)


// console.log(`total salaries of employees:${total}`);

// here u shold use map function becoz reduce requires only num objects it should ony contain numbers


let totalSalary=employee.map(emp=>emp[4]).reduce((prev,curr)=>prev+curr)



console.log(`total salaries of employees:${totalSalary}`);













//1. print all employee name
console.log("         ");

//  console.log("----all employee name----");
    

// for(let emp  of employee){

   
   
//         console.log(emp[1]);
        
//     {

//     }
// }


// forEach

employee.forEach(emp=>console.log(emp[1]));




//2.print total number of employee
console.log(`total number of employee is: ${employee.length}`);






//3. print developer employee details
// console.log("         ");


// console.log("developer employee details")

// for( let emp of employee){

//     if(emp[2]=="developer")
//     {
       
//         console.log(`Name:${emp[1]}`);
//         console.log(`Designation:${emp[2]}`);

//     }
// }


employee.filter(emp=>emp[2]=="developer").forEach(emp=>console.log(`Name:${emp[1]},Designation:${emp[2]}`))



//4. print employee whose salary > 30000

// console.log("         ");

// console.log("employee whose salary > 30000")


// for( let emp of employee){
//     if(emp[4]>30000)
//     {
//         console.log(`Name:${emp[1]}`);
//          console.log(`salary:${emp[4]}`);
        
//     }



// }

employee.filter(emp=>emp[4]>30000).forEach(emp=>console.log(`Name:${emp[1]},Salary:${emp[4]}`)
)



//5. print details of employee Laisha

console.log("         ");

// console.log("Details of employee Laisha");
// for( let emp of employee){
//     if(emp[1]=="Laisha")
//     {
//         console.log(`Name:${emp[1]}`);
//         console.log(`Designation:${emp[2]}`);
//         console.log(`location:${emp[3]}`);
//         console.log(`salary:${emp[4]}`);
//         console.log(`experience:${emp[5]}`);
        
        
//     }
// }

// using find fn


const emp=employee.find(e=>e[1]=="Laisha")
console.log(`
            Name:${emp[1]}
            Designation:${emp[2]}
            location:${emp[3]}
            salary:${emp[4]}
            experience:${emp[5]}
    `);




//6. Sort employee based on their salary in descending order
console.log("                                                      ");

console.log("Sort employee based on their salary in descending order");
console.log("                                                      ");


// employee.sort((a,b)=>b[4]-a[4])

// for(let emp of employee){
//     console.log(`Name:${emp[1]}  ,Salary:${emp[4]}`);
//     console.log("                                                      ");

    


// }

employee.sort((a,b)=>b[4]-a[4]).forEach(emp=>console.log(`Name:${emp[1]}  ,Salary:${emp[4]}`));


   

//7. Sort employee based on their experience in ascending order

console.log("                                                      ");

console.log("Sort employee based on their experience in ascending order");
console.log("                                                      ");


// employee.sort((a,b)=>a[5]-b[5])

// for(let emp of employee){
//     console.log(`Name:${emp[1]} , Experience:${emp[5]}`);
//     console.log("                                                      ");

    


// }

employee.sort((a,b)=>a[5]-b[5]).forEach(emp=>console.log(`Name:${emp[1]}  ,Experience:${emp[5]}`));


