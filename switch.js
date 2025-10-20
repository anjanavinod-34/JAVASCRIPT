// wap to dispaly day according to user input

// to import prompt-sync
var prompt = require('prompt-sync')(); //after pasting this only u should add the very next line
var day = prompt('input any day:');

// console.log(day);


switch(day){
   case "monday":console.log("Weekday!!");
                    break;
   case "tuesday":console.log("Weekday!!");
                    break;
   case "wednesday":console.log("Weekday!!");
                    break;
   case "thursday":console.log("Weekday!!");
                    break;
   case "friday":console.log("Weekday!!");
                    break;
   case "saturday":console.log("Weekend!!");
                    break;
   case "sunday":console.log("Weekend!!");
                    break;
    default:console.log("try with other inputs!!");
                 
}


    
    

