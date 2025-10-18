var userword = prompt("Enter a word to be reserved");
var h1 = document.firstElementChild.firstElementChild;

function Revsersed(word) {
  var revstring = word.split("").reverse().join("");
  alert("Reversed string: " + revstring);
}
Revsersed(userword);

var userint = prompt("Enter a number to be checked if its a palindrome");
function IsitPal(num) {
  var reversednum = num.split("").reverse().join("");

  if (num % reversednum == 0) {
    alert("The number entered is a palindrome!");
  } else {
    alert("The number entered is not a palindrome!");
  }
}
IsitPal(userint);

var userbill = prompt("Enter the subtotal of the bill");
var tip = prompt("Enter desired tip % (in .## formatt)");

function Totaltip(num, tip) {
  num = parseFloat(num);
  tip = parseFloat(tip);

  var total = num * tip + num;
  alert("Total amount due is: " + total.toString());
}
Totaltip(userbill, tip);
