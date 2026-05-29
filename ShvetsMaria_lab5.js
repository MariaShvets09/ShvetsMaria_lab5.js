// Callback version
function asyncFilterCallback(array, callback, done) {
    let result = [];
    let completed = 0;

    array.forEach((item) => {
        setTimeout(() => {
            if (callback(item)) {
                result.push(item);
            }

            completed++;

            if (completed === array.length) {
                done(result);
            }
        }, 300);
    });
}

// Promise version
function asyncFilterPromise(array, callback) {
    return new Promise((resolve) => {
        let result = [];
        let completed = 0;

        array.forEach((item) => {
            setTimeout(() => {
                if (callback(item)) {
                    result.push(item);
                }

                completed++;

                if (completed === array.length) {
                    resolve(result);
                }
            }, 300);
        });
    });
}

// Abortable version
function asyncFilterAbortable(array, callback, signal) {
    return new Promise((resolve, reject) => {

        if (signal.aborted) {
            reject("Operation cancelled");
            return;
        }

        let result = [];
        let completed = 0;

        array.forEach((item) => {
            setTimeout(() => {

                if (signal.aborted) {
                    reject("Operation cancelled");
                    return;
                }

                if (callback(item)) {
                    result.push(item);
                }

                completed++;

                if (completed === array.length) {
                    resolve(result);
                }

            }, 300);
        });
    });
}

// Demo data
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// Callback demo
asyncFilterCallback(
    numbers,
    n => n % 2 === 0,
    result => console.log("Callback:", result)
);

// Promise demo
asyncFilterPromise(
    numbers,
    n => n % 2 === 0
).then(result =>
    console.log("Promise:", result)
);

// Async/Await demo
async function runExample() {
    const result = await asyncFilterPromise(
        numbers,
        n => n > 4
    );

    console.log("Async/Await:", result);
}

runExample();

// Abort demo
const controller = new AbortController();

asyncFilterAbortable(
    numbers,
    n => n % 2 === 0,
    controller.signal
)
.then(result =>
    console.log("Abortable:", result)
)
.catch(error =>
    console.log(error)
);

// controller.abort(); // розкоментувати для перевірки скасування