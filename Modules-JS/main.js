// import signupData from "./signupPage.mjs";
// import { loginData } from './loginPage.mjs';
import signUp from "./signupPage.mjs";
import { login, newEmployeeId } from './loginPage.mjs';

function application() {
    signUp();
    login();
    console.log(newEmployeeId);
}
application();