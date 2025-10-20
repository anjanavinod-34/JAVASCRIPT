accounts=[
    {
        acno:1000,ac_type:'savings',balance:45000,transaction:[
            {
                to:1001,amount:5000,msg:'ebill',mode:'gpay'
            },
            {
                to:1002,amount:2000,msg:'emi',mode:'neft'
            },
            {
                to:1003,amount:1000,msg:'recharge',mode:'phonePay'
            },
        ]
    },
    {
        acno:1001,ac_type:'current',balance:30000,transaction:[
            {
                to:1000,amount:1000,msg:'grossary',mode:'gpay'
            },
            {
                to:1002,amount:7000,msg:'gift',mode:'phonePay'
            },
            {
                to:1003,amount:10000,msg:'emi',mode:'neft'
            },
        ]
    },
    {
        acno:1002,ac_type:'fixed',balance:100000,transaction:[
            {
                to:1000,amount:5000,msg:'ebill',mode:'gpay'
            },
            {
                to:1001,amount:2000,msg:'emi',mode:'neft'
            },
            {
                to:1003,amount:1000,msg:'recharge',mode:'phonePay'
            },
        ]
    },
    {
        acno:1003,ac_type:'savings',balance:30000,transaction:[
            {
                to:1001,amount:5000,msg:'ebill',mode:'gpay'
            },
            {
                to:1002,amount:2000,msg:'emi',mode:'neft'
            },
            {
                to:1000,amount:1000,msg:'recharge',mode:'phonePay'
            },
        ]
    }
]





//1. total number of accounts
console.log(`--------------------Total number of accounts:${accounts.length} -------------------`)




//2. print account number whose ac_type is savings
console.log("--------------------Account number whose ac_type is savings-------------------")

accounts.filter(item=>item.ac_type=="savings").forEach(item=>console.log(`Account Number:${item.acno},Account_type:${item.ac_type}`)
)



//3.print the balance of accnount number 1000

console.log("-------------------Balance of AC No. 1000-------------");

accounts.filter(item=>item.acno==1000).forEach(item=>console.log(`Account Number:${item.acno},Balance:${item.balance}`)
)


//4. print all gpay transactions
console.log("-----------------All gpay Transactions-----------------");


console.log(accounts.map(acc=>acc.transaction).flat().filter(item=>item.mode=="gpay"));


//5. print all transaction whose amount > 5000
console.log("all transactions greater than rs.5000");

console.log(accounts.map(acc=>acc.transaction).flat().filter(item=>item.amount>5000));

//6. print credit transaction of account 1002

console.log("---------------All credit Transaction of 1002-----------------");

const creditTransaction1002=accounts.map(acc=>acc.transaction).flat().filter(item=>item.to==1002)
console.log(creditTransaction1002)


//7. print total credited amount of 1002
console.log("                               ");

const creditAmount1002=creditTransaction1002.map(item=>item.amount).reduce((a,b)=>a+b)
console.log(`----------Total credited amount to 1002: ${creditAmount1002}   -------------------------`);





//8. print debit transaction of account 1002
console.log(" ----------------- debit transaction of account 1002------------                                           ");

const debitTransaction1002=accounts.find(item=>item.acno==1002).transaction
console.log(debitTransaction1002);


//9. print total debited amount of 1002

console.log(`----------Total credited amount to 1002: ${debitTransaction1002.map(item=>item.amount).reduce((a,b)=>a+b)}   -------------------------`);


//10. print transaction history of 1002
console.log("-------------Transacation history of 1002-----------");
console.log([...creditTransaction1002,...debitTransaction1002]);



// 11. print currentBalance(balance+credited amount) of 1002

console.log(`--------------Current balance of 1002:${accounts.find(item=>item.acno==1002).balance+creditAmount1002} ---------------`);




//12. print highest balance account details

const highestBalanceAccount=accounts.reduce((a,b)=>a.balance>b.balance?a:b)




console.log(`--------Account ${highestBalanceAccount.acno} has  highest balance of  ${highestBalanceAccount.balance}`);
