
const promise1 = new Promise((resolve, reject) => {
    resolve("Registration Successful");
});

const promise2 = new Promise((resolve, reject) => {
    reject("Email Verification Failed");
});

const promise3 = new Promise((resolve, reject) => {
    resolve("Profile Created");
});

Promise.allSettled([promise1, promise2, promise3])

    .then((results) => {
        console.log(results);
    })

    .catch((error) => {
        console.log(error);
    });


    