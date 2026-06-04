// The Token Manager: You are developing a user authentication system, and you need to manage user authentication tokens. Implement a function named setAuthToken that takes an authentication token and sets it in localStorage with an expiration time.


// solution 1 by me:

let obj_AT_T = {
    token:"Priti",
    extime:2000
}

function setAuthToken(auth_token)
{
    localStorage.setItem("Authentication Token", JSON.stringify(auth_token))
     setTimeout(() => {
        localStorage.removeItem("Authentication Token")
    }, obj_AT_T.extime);

}

setAuthToken(obj_AT_T)










// solution 2 by chatgpt
// Date.now().... current time deta hai 

// let obj_AT_T = {
//     token: "Priti",
//     expiryTime: Date.now() + 5000
// };

// function setAuthToken(auth_token) {

//     localStorage.setItem(
//         "Authentication Token",
//         JSON.stringify(auth_token)
//     );

// }

// function getAuthToken() {

//     let data = localStorage.getItem("Authentication Token");

//     if (!data) {
//         console.log("Token not found");
//         return;
//     }

//     let token_obj = JSON.parse(data);

//     if (Date.now() > token_obj.expiryTime) {

//         localStorage.removeItem("Authentication Token");

//         console.log("Token expired");

//     }
//     else {

//         console.log("Valid Token :", token_obj.token);

//     }

// }

// setAuthToken(obj_AT_T);

// getAuthToken();
