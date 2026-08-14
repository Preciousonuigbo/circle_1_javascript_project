// ACTIVITY 1
// Building a Welcome program



 {
    let name = prompt("Enter your Name");
    let age = Number(prompt("Enter your current age"));
    let birthYear = new Date().getFullYear() - age;
    alert(`My name is ${name} and i am was born in ${birthYear}`);
 }


{
    // Modified Welcome program
    let name = prompt("Enter your Name");
    let age = Number(prompt("Enter your current age"));
    let birthYear = new Date().getFullYear() - age;
    let hobbies = prompt("Enter hobbies");
    alert(`My name is ${name} and i am was born in ${birthYear}, my hobbies are ${hobbies}.`);
}








// ACTIVITY 2
// Receipt Generator



{
    let itemName = prompt("Enter itemname");
    let price = Number(prompt("Enter price"));
    let qty = Number(prompt("How many are you buying?"));
    let subTotal = Math.round(price * qty);
    // discount code
    let discount = 0.5;
    let total = subTotal - discount;

    alert(`
        ====RECEIPT====
        item Name: ${itemName}
        price: $${price}
        quantity: ${qty}
        discount: $${discount}
        Total Amount: $${total}
        `);
}


// ACTIVITY 3
// UserName Generator



{
    let firstName = prompt("Enter First name")
    if (firstName.length > 8) {
        firstName = firstName.slice(0,8)
    }
    let favouriteNum = Number(prompt("Enter favourite Number"));
    let userName = firstName.toLocaleLowerCase().trim()
    + favouriteNum;
    alert(`username: ${userName}`);
}



// ACTIVITY 4
// Grade Rounder and Reporter



{
    let studentName = prompt("Enter Name").toLocaleUpperCase().trim();
    let studentScore = Math.round(Number(prompt("Enter score")));
    let finalScore = Math.ceil(Math.random() * 5 + studentScore);
    alert(`${studentName} final score is ${finalScore}`);
}

// ACTIVITY5
// MOVIE TICKET PRICER

// children on weekday = 5000
// children on weekend = 7000
// Senior on weekday = 10000
// Senior on weekend = 15000
//  if age <= 16 and it weekday; print out 5000
//  if age <= 16 and it weekend; print out 7000
//  if age > 16 and it weekday; print out 10000
//  if age > 16 and it weekend; print out 15000

{
    let age = Number(prompt("Enter age"));
    let day = prompt("Enter weekday or weekend");

    if (age <= 16 && day === "weekday") {
        alert(`Ticket price is NGN5000`)
    } else if (age <= 16 && day === "weekend") {
        alert(`Ticket price is NGN7000`)
    } else if (age > 16 && day === "weekday") {
        alert(`Ticket price is NGN10000`)
    } else if (age > 16 && day === "weekend"){
        alert(`Ticket price is NGN15000`)
    } else {
        alert(`Invalid input`)
    }
}





// ACTIVITY 8
// TIP CALCULATOR TOOLKIT


{
    // Calculate tip value (First function)
    function tip(total, percentage){
    return total * percentage;
    }
    let calculateTip = tip(5000, 0.1);

    // Final message (Second function)
    function finalMessage(){
        console.log(`Tip for work done is ${calculateTip}`)
    }
    finalMessage();

    // Amount per person (Third function)
    function splittedBill(total, noOfPerson) {
        return total / noOfPerson;
    }
    let amountPerPerson = splittedBill(5000, 3);
    console.log(`The amount gotten by each person is ${amountPerPerson}`);
}



// ACTIVITY 9
// MATH HELPER TOOLKIT


{
    let convertPercentageToDecimal = (value) =>  value / 100;

    console.log(`The decimal value is ${convertPercentageToDecimal(25)}`);


    let calculateAreaOfRectangle = (length, breadth) => length * breadth;
    console.log(`The area of our rectangle is ${calculateAreaOfRectangle(4, 9)}`);
    console.log(`The area of our rectangle is ${calculateAreaOfRectangle(10, 5)}`);

    let toFahrenheit = (celsius) =>
    (celsius * 1.8) + 32;
    console.log(`The temperature in fahrenheit is ${toFahrenheit(35)}`);
    // console.log(`The temperature in fahrenheit is ${toFahrenheit(100)}`);

    // EXTENSION CHALLENGE
    let toCelsius = (fahrenheit) => (fahrenheit - 32) * 5/9;
    console.log(`The temperature in Celsius is ${toCelsius(95)}`)
}


// ACTIVITY 10
// ORDER CHECKOUT PROGRAM


{
    let name = prompt("Enter name").trim();
    let itemName = prompt("Enter item name")
    let price = Number(prompt("Enter amount"));
    let qty = Number(prompt("Enter Quantity"));

    let calculateSubTotal = (price, qty) => {
        return price * qty
    }
    let subTotal = calculateSubTotal(price, qty);
    let shipping = subTotal >= 100000 
        ? "Free Delivery" : "Delivery Fee applies"


    alert(`
        Name: ${name}
        item Name: ${itemName}
        Quantity: ${qty}
        price: ${price}
        SubTotal: ${subTotal}
        ${shipping} 
        `);
}

