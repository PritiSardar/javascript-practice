// The Coffee Machine: In your coffee shop application, you need to simulate the process of brewing coffee asynchronously. Write an async function named brewCoffee that takes the type of coffee and returns a promise. The promise should resolve with a message indicating that the coffee is ready after a random delay

let ran = Math.floor(1 + Math.random() * 3)
async function brewCoffee(c_type) {

    return new Promise((resolve, reject) => {
        let b = confirm(`Press ok to confirm your type of coffee, is it ${c_type} Coffee ?`);
        if (b == true) {
            setTimeout(() => {
                resolve(`Your ${c_type} coffee is ready`)
            }, ran * 1000);


        }
        else {

            reject("This coffee is not available right now..")

        }

    })


}

async function coffee() {
    try{
        let result = await brewCoffee("Cold")
    console.log(result)

    }

     catch(error) {

        console.log(error);

    }
}

coffee()
