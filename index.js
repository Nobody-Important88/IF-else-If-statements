const prompt= require('prompt-sync')()

//1
let tempature = parseInt(prompt("Whtas the temperature in numbers for celcius "))
if (tempature>30)
    console.log("Its Hot")
else if (tempature >20)
    console.log("Its warm")
else if (tempature >10)
    console.log("Its cool")
else
    console.log("Its cold")

//2
let weekdays = parseInt(prompt("Pic a number from 1-7 "))
if (weekdays <= 1)
    console.log("Monday")
else if (weekdays <= 2)
    console.log("Tuesday")
else if (weekdays <= 3)
    console.log("Wendsday")
else if (weekdays <= 4)
    console.log("Thursday")
else if (weekdays <= 5)
    console.log("Friday")
else if (weekdays <= 6)
    console.log("Saturday")
else if (weekdays <= 7)
    console.log("Sunday")
else 
    console.log("not a number from the list")

//3
let  age = parseInt(prompt("what age are you "))
if (age<=12)
    console.log("kid")
else if (age<=19)
    console.log("teen")
else if (age<=59)
    console.log("Adult")
else 
    console.log("senior")

//4
let bminum = parseFloat(prompt("Give a BMI value from 18.5 to 30 "))
if (bminum<18.5)
    console.log("Underweight")
else if (bminum<=24.9)
    console.log("Normal weigth")
else if (bminum<=29.9)
    console.log("Overweight")
else 
    console.log("Obese")

//5

let stoplight = prompt("Give a stoplight color ")
if (stoplight === "red")
    console.log("Stop")
else if (stoplight==="green")
    console.log("Go")
else if (stoplight==="yellow")
    console.log("Slow down")
else 
    console.log("invalid light color")  

//6
let month = parseInt(prompt("Choose a month based on the number "))
if (month === 1 || month === 2 || month === 12)
    console.log("Winter")
else if (month === 3 || month === 4 || month === 5)
    console.log("Spring")
else if (month === 9 || month === 10 || month === 11)
    console.log("Fall")
else if (month === 6 || month === 7 || month === 8)
    console.log("Summer")
else 
    console.log("Month doesnt happen")  

//7
let water = parseInt(prompt("Give me a temperature for the water in celsius "))
if (0>water)
    console.log("Ice")
else if (water<=99)
    console.log("Water")
else if (water<=100)
    console.log("Steam")
else 
    console.log("idk")

//8
let taxes = parseInt(prompt("Set an income to find the taxes "))
if (taxes<=10000)
    console.log("No taxes")
else if (taxes<=30000)
    console.log("10% taxes")
else if (taxes<=60000)
    console.log("20% taxes")
else if (taxes<=100000)
    console.log("30% taxes")
else 
    console.log("40% taxes")

//9
let systolic = parseInt(prompt("State your systolic number out of 180 "))
let diastolic = parseInt(prompt("State your diastolic number out of 120 "))
if (systolic<120 && diastolic<=80)
    console.log("Normal")
else if (systolic<=129 && diastolic<=80)
    console.log("Elevated")
else if (systolic<=139 || diastolic<89)
    console.log("High BP Stage 1")
else if (systolic<=180 || diastolic<=120)
    console.log("High BP Stage 2")
else if (systolic>180 || diastolic>120)
    console.log("Hypertensive crisis")
else 
    console.log("Thats not possible")

//10 
let score = parseInt(prompt("State your credit score"))
if (score <850 && 800<score)
    console.log("Exceptional - Best rates available")
else if (score <799 && 740<score)
    console.log("Very Good - Better than average")
else if (score <739 && 670<score)
    console.log("Good - Near or above average")
else if (score <669 && 580<score)
    console.log("Fair - Below average")
else if (score <578 && 300<score)
    console.log("Poor - Credit may be denied")
else 
    console.log("Invalid out of range")
/*
let  = parseInt(prompt(""))
if ()
    console.log("")
else if ()
    console.log("")
else if ()
    console.log("")
else 
    console.log("")  */
