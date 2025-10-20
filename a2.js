expenseArray=[12000,34000,27000,56000,10000,39000]

// display least expense

var leastExpense=expenseArray[0]
for(let num of expenseArray)
{
    if(num<leastExpense)
    {
        leastExpense=num
    }
}

console.log(`Least Expense: ${leastExpense}`);






// display highest expense


var highestExpense=expenseArray[0]
for(let num of expenseArray)
{
    if(num>highestExpense)
    {
        highestExpense=num
    }
}

console.log(`Highest Expense: ${highestExpense}`);







// display total expense

var totalExpense=0
for(let num of expenseArray)
{
  
    
        totalExpense+=num
    
}

console.log(`Total Expense: ${totalExpense}`);


