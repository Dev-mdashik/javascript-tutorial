// Named Export 
/** I can send multiple data in single file */
/** If u use named export, U should import with Object Literal */

// export let loginData = {
//     uName : 'John',
//     uRole : 'Developer'
// }

let loginData = {
    uName : 'John',
    uRole : 'Developer'
}

export const newEmployeeId = 'ID@123';

export function login() {
    console.log(loginData);
}
