
// Chp 26-30

// Q:1

// var pos = prompt("Write a Positive number")
// document.write("Number : ",pos,"<br>")
// var roundoff = Math.round(pos)
// document.write("Round Off Value : ",roundoff,"<br>")
// var floor = Math.floor(pos)
// document.write("Floor : ",floor,"<br>")
// var ceil = Math.ceil(pos)
// document.write(" ceil : ",ceil,"<br>")

// Q:2

// var neg = prompt("Write a Negative number")
// document.write("Number : ",neg,"<br>")
// var roundoff = Math.round(neg)
// document.write("Round Off Value : ",roundoff,"<br>")
// var floor = Math.floor(neg)
// document.write("Floor : ",floor,"<br>")
// var ceil = Math.ceil(neg)
// document.write(" ceil : ",ceil,"<br>")

// Q:3

// var absolute = prompt("Write a number")
// var absval = Math.abs(absolute)
// document.write("Absolute Value : ",absval)

// Q:4

// var num = Math.round(Math.random() *6 )
// document.write("Random Dice value : " + num)

// Q:5

// var toss = Math.round(Math.random() * 1 ) + 1
// if( toss == 2 ){
//     document.write( "Rnadom coin value : Heads" )
// }else if ( toss == 1 ){
//     document.write( "Rnadom coin value : Tails" )
// }

// Q:6

// var random = Math.round(Math.random() * 100 )
// document.write("Random Number : " + random)

// Q:7

// for(;;){
//     var weight = prompt("Enter Your Weight")
//     var newweight = parseFloat(weight)
//     if(!weight){
//         alert("Please Enter Your Weight")
//         continue;
// } else if (isNaN(newweight) ){
//         alert("Please Enter Your Weight in Number")
//         continue
// }else{
//     break
// }
// }

// document.write("Weight of the user is ",newweight," kilograms")

// Q:8

// for(;;){
//     var secretnum = 10
//     var usernum = prompt("Enter a Number")
//     if(!usernum){
//         alert("Please Enter a Number")
//         continue
//     }else if ( isNaN(usernum) ){
//         alert("It should start with number")
//         continue
//     }else if ( usernum != secretnum ){
//         alert("Try Again")
//     }else if ( usernum == secretnum ){
//         alert("Congratulations")
//         break
//     }

// }
