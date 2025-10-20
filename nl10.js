// *  *   *  *   *
// *             *
// *             *
// *             *
// *  *   *  *   *

for(row=1;row<=5;row++)
{
    let rowContent=""

    for(col=1;col<=5;col++)
        if(col==1 || col==5 || row==1 || row==5)
        {
            rowContent+="* "
        }

        else{
            rowContent+="  "
        }

        console.log(rowContent);
        
}