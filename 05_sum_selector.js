// The Sum Selector: You are working on a function that should sum all numbers in an array until it encounters a negative number. Write a function that performs this summation.

let arr = [12, 5, 0, 6 , -8, -1, -5, 100];
let sum = 0;

function summation()
{
let i = 0;
while(arr[i] >= 0)
{
     sum = sum + arr[i];
     i++;

}
console.log("sum until negative number : " + sum)
}

summation();


 


