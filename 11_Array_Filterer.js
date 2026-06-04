// The Array Filterer: You are building a search feature for your e-commerce site. Write a function named filterProducts that takes an array of product objects and a filter criterion. The function should return a new array containing only the products that match the filter criterion.
let arr = [
    {name:"samsung", category:"mobile", prize: 20000},
    {name:"maxi dress", category:"dress", prize: 200},
      {name:"panjabi dress", category:"dress", prize: 600},
];

function filterProducts(product_arr, filter_cri){

    let pro = product_arr.filter((product)=>{


       return product["category"] === filter_cri;
       
         
    });
    return pro
}

let result = filterProducts(arr, "mobile")
console.log(result)


