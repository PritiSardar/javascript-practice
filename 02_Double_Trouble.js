// 2. The Double Trouble: You are tasked with writing a function that doubles each element in an array. However, there's a catch: if the array contains consecutive duplicate elements, only double one of them. 


let Arr = [2, 3, 4, 5, 5, 7, 6]
let Arr2 = [];
function doubleElement(){

  for(let i=0;i<Arr.length;i++)
  {
    if(!(Arr[i]===Arr[i-1]))
    {

        Arr2.push(Arr[i]*2)
    }
  }
  console.log(Arr2)
}

doubleElement()