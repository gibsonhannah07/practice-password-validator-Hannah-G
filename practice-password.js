const readlineSync = require('readline-sync');

//Checking password requirements//

function isValidPassword(password) {
    let hasUpperCase = false;
    let hasNumber = false;

    //check password length; must be >8//
    if (password.length <8) {
        return false;
    }
    //use a for loop to check characters//
    for (let i = 0; i < password.length; i++) {
        let char = password[i];
        ////stopped here 10/14//
    }

}

do {
    password = readlineSync.question('Please enter a password with correct requirements: ');
    isValid = isValidPassword(password);

    if (!isValid) {
        console.log("Invalid Password. Please make sure your password is at least 8 characters long, has at least one uppercase letter, and has at least one number.");
     }

} while (!isValid);

console.log("Your password is valid!");