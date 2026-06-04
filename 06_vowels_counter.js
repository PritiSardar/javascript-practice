// The Vowel Counter: You need to create a function that counts the number of vowels in a given string. Consider both uppercase and lowercase vowels.


// let M_str = prompt("Enter any string").toLowerCase()


// let count = 0;

// for(let i=0;i<M_str.length;i++)
// {
// if(
//     M_str[i]==="a"||
//     M_str[i]==="e"||
//     M_str[i]==="i"||
//     M_str[i]==="o"||
//     M_str[i]==="u"
// ){
//    count++
// }
// }
// console.log(count)

// OR

let str = prompt("Enter any string").toLowerCase()


let count = 0;
function vowelCounter(M_str){
for(let i=0;i<M_str.length;i++)
{
if(
    M_str[i].includes("a") || 
    M_str[i].includes("e") ||
    M_str[i].includes("i") ||
    M_str[i].includes("o") ||
    M_str[i].includes("u")
){
   count++
}
}
console.log(count) 
}

vowelCounter(str)