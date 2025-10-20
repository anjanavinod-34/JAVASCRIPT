const baleno={
    model:"HatchBack",
    manufacturer:"Marutu Suzuki",
    price:" 10 Lakhs"

}


const glanza={
    manufacturer:"Toyota",
    price:"13 Lakhs"

}
// eg for prototype inheritence
glanza.__proto__ =baleno
console.log(`Model of GLANZA : ${glanza.model}, Manufacturer : ${glanza.manufacturer}`);
