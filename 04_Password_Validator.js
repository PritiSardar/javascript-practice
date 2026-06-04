// 4. The Password Validator: You are building a password validation feature. Create a function that checks if a given password meets the following criteria: at least 8 characters long, contains both uppercase and lowercase letters, and includes at least one digit.


function passwordValidator(password) {
    if (
        
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password) &&
        password.length>=8
    ){
        console.log("Your password saved....")

    }
    else
    {
        console.log("Password does not meet the criteria...")

    }
}
let password = prompt("Enter your password: ")

passwordValidator(password)
