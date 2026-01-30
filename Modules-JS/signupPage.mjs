// Default Export
/** U can't send multiple data in single file */
/** If u use default export, U shouldn't import with Object Literal */

// let signupData = {
//     uName : 'John',
//     email : 'john@gmail.com',
//     age : 45
// }

// export default signupData

let signupData = {
    uName : 'John',
    email : 'john@gmail.com',
    age : 45
}

function signUp() {
    console.log(signupData);    
}

export default signUp 