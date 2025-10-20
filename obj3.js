pattern= "ABBCADDBAAC"
// wap display first recursive character from the given pattern

// Ans:B

const output={}
const charArray=pattern.split("")

for(let char of charArray)
{
    if(output.hasOwnProperty(char)){
        console.log(`First Recursive character in pattern ${pattern} :${char}`);
        break
        
    }

    else{
        output[char]=1
    }
}





