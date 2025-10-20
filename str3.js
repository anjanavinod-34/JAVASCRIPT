// w.a.p to check mail is valid gmail

var prompt = require('prompt-sync')();
var mail = prompt('input your mail id: ');


console.log(mail.endsWith("@gmail.com")?"VALID GMAIL":"NOT A VALID GMAIL");
