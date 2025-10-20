// print sum of pair of 2 numbers is 7 (2,5) (3,4)
pairArray=[2,3,4,5]
pairSum=7

for(let i=0;i<pairArray.length;i++)
{
    for(let j=i+1;j<pairArray.length;j++)
    {
        if(pairArray[i]+pairArray[j]==pairSum){
            console.log(`(${pairArray[i]},${pairArray[j]})`)
            
        }
    }
}
