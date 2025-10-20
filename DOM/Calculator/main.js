// display content:used to display content

function displayContent(content)
{
 result.value+=content   
//  here i need to display more than 1 content on screen so += conacatinate
}


// all clear

function clearCalcuDisplay()
{
    result.value=""
}

// backspace to remove last digit

function removeLastCalcDigit()
{
    result.value=result.value.slice(0,-1)
}

// equals

function CalcuResult()
{
    try{
            result.value=eval(result.value)

    }
    catch{
        result.value="Invalid Expression"
    }
}