// eg for currying fn :where we can split multi arg fn to single arg fn 


// const add=(a,b,c,d)=>{
//     return a+b+c+d
// }





const add = (a)=>
{
     return b=>{
        return c=>{
             return d=>{
                return d+c+b+a
            }
        }
    }
}

console.log(`result = ${add(10)(20)(30)(40)}`);



