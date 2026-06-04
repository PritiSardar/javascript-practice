// Async Array Mapping: Write an asynchronous function that takes an array of numbers and returns a new array of Promises where each number is multiplied by 2 after a delay of 500 milliseconds.

let Arr = [10, 20, 30, 40, 50]

async function getdata(arr) {
    let result = arr.map((element) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(element * 2)
            }, 500);
        });
    });

    return result;
    
}

async function solve() {

let final = await getdata(Arr)
console.log(final)
}


solve();

