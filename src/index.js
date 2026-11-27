import { ERROR_MESSAGES } from "./assets/error-msg";

export function sayHello(name){
    if (typeof name !== "string"){
        throw new Error(ERROR_MESSAGES.stringErr);
    }

    return `Hello ${name.toUpperCase()}`;
}

// try {
//     console.log(sayHello(true));
// } catch (error){
//     console.table({
//         msg: error.message,
//         dev: "prob not string",
//     })
// } 





// console.log(
//     "important function; must run",
// )