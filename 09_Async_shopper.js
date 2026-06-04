// The Asynchronous Shopper: Imagine you are building an online shopping application. Write an asynchronous function called placeOrder that simulates placing an order and returns a promise. The promise should resolve with an order confirmation message after a random delay.

let ran = Math.floor(1 + Math.random() * 3)
async function placeOrder() {

    return new Promise((resolve, reject) => {
        let b = confirm("press ok to confirm your order");
        if (b == true) {
            setTimeout(() => {
                resolve("your order confirmed...")
            }, ran * 1000);


        }
        else {

            reject("Something went wrong... try after sometimes")

        }

    })


}

async function order() {
    try {

        let result = await placeOrder()
        console.log(result)
    }

    catch (error) {

        console.log(error);

    }

}

order()


