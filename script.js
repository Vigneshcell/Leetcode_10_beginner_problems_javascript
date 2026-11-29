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
