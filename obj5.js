var car ={
    name:"boleno",
    model:"hatch-back",
    manufacturer:"Maruti Suzuki",
    price:"13 lakh"
}

//display car name and its manufacturer

console.log(`Car Name: ${car.name} , Manufacturer: ${car.manufacturer}`);


//check 'model' key is present then display its value

if('model' in car){
    console.log(`Model : ${car.model}`);
    
}

//add 'varient' as automatic, manual
car.varient=["automatic","manual"]


//add color as red,white,blue,ash,black
car.color=["red","white","blue","ash","black"]


console.log(car);
