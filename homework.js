const printArray = arr => {
    // TODO Task 1
}

const reverseArray = arr => {
    // TODO Task 2
}

const search = (arr, value) => {
    // TODO Task 3. Return index of value, or -1 if not found
}

const primes = [2, 3, 5, 7, 11, 13, 17, 19];
printArray(primes); // 2, 3, 5, 7, 11, 13, 17, 19
reverseArray(primes);
printArray(primes); // 19, 17, 13, 11, 7, 5, 3, 2
let index = search(primes, 13);
console.log(index); // 2
index = search(primes, 10);
console.log(index); // -1