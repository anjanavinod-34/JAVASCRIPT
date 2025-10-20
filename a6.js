// display duplicate numbers from 2 given arrays :11,30



a1=[10,11,20,30,45]
b1=[11,25,30,37,40]

for(let num of a1)
{
    for(let data of b1)
    {
        if(data==num)
        {
            console.log(num)
            break
            
        }
    }
}