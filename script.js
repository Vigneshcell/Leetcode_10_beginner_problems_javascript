// 1.Problem - Array Prototype Last
/**
 * @return {null|boolean|number|string|Array|Object}
 */
// Array.prototype.last = function() {
//     const length = this.length;
//     if (length == 0) {
//         return -1
//     } else {
//         const lastValue = this[length - 1];
//         return lastValue;
//     }
// };

/**
 * const arr = [1, 2, 3];
 * arr.last(); // 3
 */

// 2.Problem - Counter
/**
 * @param {number} n
 * @return {Function} counter
 */
// var createCounter = function(n) {
//     return function() {
//         return n++;
//     };
// };

/** 
 * const counter = createCounter(10)
 * counter() // 10
 * counter() // 11
 * counter() // 12
 */

// 3.Problem - Return Length of Arguments Passed
/**
 * @param {...(null|boolean|number|string|Array|Object)} args
 * @return {number}
 */
// var argumentsLength = function(...args) {
//    return args.length;
// };

// argumentsLength(1,2,4);
// argumentsLength(5);
// argumentsLength({},null,"3");

// 4.Problem - To Be Or Not To Be
/**
 * @param {string} val
 * @return {Object}
 */
// var expect = function(val) {
//     return {
//         toBe : function (valueToBeChecked) {
//             if (val === valueToBeChecked){
//                 return true;
//             } else {
//                throw new Error("Not Equal");
//             }
//         },
//         notToBe: function (valueToBeChecked) {
//             if (val !== valueToBeChecked) {
//                 return true;
//             } else {
//                 throw new Error("Equal");
//             }
//         }
//     };
// };

/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */

// 5.Problem - Counter 2
/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
// var createCounter = function(init) {
//     let currentValue = init;
//     return {
//         increment: function () {
//             return ++currentValue;
//         },
//         decrement: function () {
//             return --currentValue;
//         },
//         reset: function() {
//             currentValue = init;
//             return currentValue;
//         }
//     };
// };
/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */


// 6.Problem - Allow One Function Call
/**
 * @param {Function} fn
 * @return {Function}
 */
// var once = function(fn) {
//     let called = false;
//     return function(...args){
//         if(!called) {
//             called = true;
//             return fn(...args);
//         }
//     }
// };

/**
 * let fn = (a,b,c) => (a + b + c)
 * let onceFn = once(fn)
 *
 * onceFn(1,2,3); // 6
 * onceFn(2,3,6); // returns undefined without calling fn
 */

// 7.Problem - reverse an array without inBuilt reverse function
// function reverseArray (arr) {
//     let reversedArray = [];
//     for(let i=arr.length-1;i>=0;i--){
//         reversedArray.push(arr[i]);
//     }
//     return reversedArray;
// };

// console.log(reverseArray([1,2,3,4,5]));

// 8.Problem - RemoveDuplicates
// function removeDuplicates(arr) {
//     let filteredArray = [];
//     for(i=0;i<arr.length;i++){
//         let isPresent = false;

//         for (let j = 0; j < filteredArray.length; j++) {
//             if (arr[i] === filteredArray[j]) {
//                 isPresent = true;
//                 break;
//             }
//         }

//         if (!isPresent) {
//             filteredArray.push(arr[i]);
//         }
//     }
//     return filteredArray;
// };

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

// 9.Problem - Count even and odd numbers
// function countEvenOddNumbers (arr) {
//     let evenCount = 0;
//     let oddCount = 0;
//     for(i=0;i<arr.length;i++) {
//         const currentNumber = arr[i];
//         if(currentNumber % 2 == 0){
//             evenCount++;
//         } else {
//             oddCount++;
//         }
//     }
//     console.log("Even:",evenCount);
//     console.log("Odd:",oddCount);
// };
// countEvenOddNumbers([1, 2, 3, 4, 5]);

// 10.Problem - Check whether a property exists in a object
// function checkPropertyExist(obj, keyToBeChecked) {
//     for (let key in obj) {
//         if (key === keyToBeChecked) {
//             return true;
//         }
//     }

//     return false;
// }

// const student = {
//     name: "John",
//     age: 21,
//     grade: "A"
// };

// console.log(checkPropertyExist(student, "marksss")); 
