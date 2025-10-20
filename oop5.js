



// used to gwt to know how polymorphism is applied in js 
// using rest operator: " ... "


function add(...arg){
  console.log(arg);
  console.log("Result="+arg.reduce((a,b)=>a+b));
  
  
    
}


 add(10,20)
 add(10,20,50)
add(10,20,80,45)




