const employee={
    empID: 1000,
    empName:'Neelima',
    empDesg:'Developer'
}

console.log(employee)

console.log(`Employee Name : ${employee['empName']}`);
console.log(`Employee Designation : ${employee.empDesg}`);


// insert

console.log(`Insert Salary`);
employee.empSalary=30000
console.log(employee);

// update

console.log(`Increment the slary by 5000 `);
employee.empSalary+=5000
console.log(employee);

// check key is in the object using "in"
console.log(`Check empLocation is in employee`);
if('empLocation' in employee)
{
    console.log(`Employee Location: ${employee.empLocation}`);
}
else{
    employee.empLocation="Kochi"
    console.log(employee);
    
}

// check using hasOwnProperty()

console.log(`Check id is available for employee: ${employee.hasOwnProperty('empID')&&employee.empID}`);

// access all keys in  an object
console.log("Display all the keys in employee object: "+Object.keys(employee));



// access all values in  an object
console.log("Display all the values in employee object: "+Object.values(employee));

// print all key,value using for loop

console.log(`Display employee`);
for(let key in employee){
    console.log(`${key}:${employee[key]}`);
    
}










