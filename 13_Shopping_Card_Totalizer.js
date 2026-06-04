// The Shopping Cart Totalizer: You are working on an e-commerce website, and you need to calculate the total cost of items in the shopping cart. Implement a function named calculate Total that takes an array of products with prices and quantities and returns the total cost.

let Products_List = [
    {name:"bottle", price:40,quantity:2},
    {name:"dress", price:500,quantity:3},
    {name:"bag", price:200,quantity:1},
    {name:"pen", price:10,quantity:5},
    {name:"book", price:50,quantity:4},
]

function calculateTotal(product_arr){
let Total_Amount = product_arr.reduce((total, product)=>{
    return total + (product["price"]*product["quantity"])
},0)
   console.log("The Total cost of your products is : ",Total_Amount)
}


calculateTotal(Products_List)