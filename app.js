var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var Months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

var today = new Date();
var theDate = today.getDate();
var theMonth = today.getMonth();
var theDay = today.getDay();

var nameOfDay = days[theDay];
var nameOfMonth = Months[theMonth];

console.log(theDate + " " + nameOfDay + " " + nameOfMonth);