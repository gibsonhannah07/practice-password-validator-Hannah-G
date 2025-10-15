const readlineSync = require('readline-sync');

//Checking password requirements//

function isValidPassword(password) {
    let hasUpperCase = false;
    let hasNumber = false;

    //check password length; must be >8//
    if (password.length <8) {
        return false;
    }
    for (let i = 0; i < password.length; i++) {
        let char = password[i];
        //check for capital letters//
        if (char === char.toUpperCase() && char!== char.toLowerCase()) {
            hasUpperCase = true;
        }
        //check for a number//
        if (!isNaN(char)) {
            hasNumber = true;
        }
        //check if both conidtions are met//
        if (hasUpperCase && hasNumber) {
            return true;
        }
    }
    return false;
}

//prompt user for password and check for conditions//
do {
    password = readlineSync.question('Passwords must be 8 characters minimum and contain one capital letter and one number. \nPlease enter a password with correct requirements: ');
    isValid = isValidPassword(password);

    if (!isValid) {
        console.log("\u2639 Invalid Password. Please make sure your password is at least 8 characters long, has at least one uppercase letter, and has at least one number.");
     }

} while (!isValid);

console.log("\u1F642 Yay! Your password is valid!");