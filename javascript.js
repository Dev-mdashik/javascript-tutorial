// document.getElementById('basic').innerHTML = 'Basic Recall';

// *************** Var Let Const KEYWORDS
// var age; // declartaion
// age = 30; // initializer

// var age = 50; // re-declaration
// age = 'hello'; //re-initializer or re-assign


// let username;  // declartaion
// username = 'mern developer';  // initializer

// let username = 'developer';  // re-declaration is not possible


// const email; // declartaion is not possible
// const email = 'abc@gmail.com'; //declartaion and initializer is only possible
// console.log( email ); 


// *************** PRINTING STATEMENT
// confirm('hello');
// alert('hello');
// prompt('Enter your age');
// const age = prompt('Enter your age');
// document.writeln('Hello World');
// document.querySelector('title').innerHTML = 'Bye'
// console.log( sd ); 


// ************************ OPERATOR

// Arithmetic operator
// console.log( 10 + 10);  //addition

// console.log( 10 - 5);  //subtraction

// console.log( 10 * 5);  //multiplication

// console.log( 10 / 5);  //division

// console.log( 10 % 3);  //modules it gives remining

// console.log( 5 ** 3);  //power of or square of (5 ** 3 = 125)


// Increament Decreament
// let num = 10;
// let value = num++;
// console.log(value , num);

// let num = 10;
// let value = num--;
// console.log(value , num);

// Post Increament Decreament
// let num = 10;
// let value = ++num;
// console.log(value , num);

// let num = 10;
// let value = --num;
// console.log(value , num);


// ******************************  ASSIGNMENT OPERTAOR

// let num = 20;
// let value = 5;

// num += value; // 25
// num -= value; // 15
// num *= value; //  100
// num /= value; // 4
// num %= value; // 0
// num **= value; // num = num ** value; // 3,200,000
// console.log(num);


// ******************************** RELATIONAL OR COMPARISONAL OPERTAOR

// It returns boolean value

// let uAge = 25;

// console.log( uAge < 30 ); // Less than
// console.log( uAge > 30 ); // Greater than
// console.log( uAge <= 30 ); // Less than or equal to
// console.log( uAge >= 30 ); // Greater than or equal to
// console.log( uAge == 30 ); // Equal to
// console.log( uAge != 30 ); // Not Equal to
// console.log( uAge === 30 ); // Equal value and same type || Strict equal
// console.log( uAge === '25' ); // Equal value and same type || Strict equal
// console.log( uAge !== 30 ); // Not Equal value and same type || Strict not equal
// console.log( uAge !== '25' ); // Not Equal value and same type || Strict not equal


// *********************************** LOGICAL OPERTAOR

// It returns boolean value

// const uAge = 25;
// console.log( (uAge < 30) && (uAge > 20)); // LOGICAL AND
// console.log( (uAge < 30) || (uAge > 20)); // LOGICAL OR

// const num = 'abc';
// console.log( !(num === 'xyz')); // LOGICAL NOT


// **************************************CONCATENATE & TEMPLATE STRING

// Normal Concatenate
// const name1 = 'Hello';
// const name2 = ' World';
// console.log( name1 + name2);

// // template string or template literal
// const name3 = 'Hello';
// const name4 = 'World';

// // console.log(`${name3} ${name4}`); // It gives space


// ***************************************TYPE CONVERSION
// Implicit type conversion
// let str = '10';
// let num = 10;
// console.log( str + num);
// console.log(typeof(str + num));

// string
// console.log( typeof('' + num));
// console.log( typeof(num + 10));



// Explicit type conversion - It will be forced to change type
// let str = Number('10');
// let num = 10;
// console.log(typeof(sVal));
// console.log(typeof(nVal));


// ****************************************CONTROL STATEMENT

// let uAadhaar = '0000 0000 0000';

// if (uAadhaar === '0000 0000 0000') {    
//     console.log('Valid');    
// } else {
//     console.log('Not Valid');    
// }

// TERNARY OPERATOR
// console.log(uAadhaar === '0000 0000 0000' ? 'VALID' : 'NOT VALID');



// ***************************************SWITCH STATEMENT

// let trafficLight = 'yellow';

// switch(trafficLight) {
//     case 'red' : 
//         console.log('Stop'); 
//         break;
//     case 'yellow' : 
//         console.log('Be Ready'); 
//         break;
//     case 'green' : 
//         console.log('GO');    
//         break;
//     default :
//         console.log('Not Working');        
// }



// *************************************NESTED IF STATEMENT
//  Military Checking

// let age = 20;
// let height = 5.7;
// let weight = 69.5;

// if(age >= 18){
//     if (height >= 5.7) {
//         if (weight >= 70) {
//             console.log('You are Selected');            
//         } else {
//             console.log(`Weight should be above 70kg, but your weight is ${weight}`);    
//         }
//     } else {
//         console.log('Height should be above 5.7 feet');        
//     }
// } else {
//     console.log('Age is not Eligible');    
// }


// *************************************FOR LOOP STATEMENT

// for(initialization; condition; counter){
    // statement
// }
// If you know the end value you can use for loop

// const array = ['apple', 'banana', 'orange'];

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
//     console.log(element);    
// }

// for (let score = 190; score <= 197; score++) {
//     console.log(score);    
// }

// ****************************************WHILE LOOP STATEMENT
// If you don't know the end value you can use while loop

// let score = 190; // Initialization

// while(score <= 197) {
//     console.log(score); //statement
//     score++; // counter
// }

// ********************************************DO WHILE STATEMENT


// ********************************************FUNCTION

// function printUserData(uName, uAge) {
//     console.log(`Hello ${uName}, ${uAge}`);
// }
// printUserData('Joseph', 27);


// let userData = {
//     name : 'Joseph',
//     age : 33
// }
// function printUserData() {
//     console.log(`Hello ${userData.name}, ${userData.age}`);
// }
// printUserData();

// ********************************************** VARIBALE DECLARATION

// 1. Named function = Normal Function or Regular Function
// 2. Anonymous function = There is no function name
// 3. Arrow function = There is no function keyword and function name, and also if you pass single parameter you don't have even paranthesis

// 1. Named function
// function sayHello() {
//     // return or no return
// }
// sayHello();

// 2. Anonymous function
// var sayHello = function() {
//     alert('hello b')
// }
// sayHello();

// 3. Arrow function
// const sayHello = () => console.log('hello b');
// sayHello();

// ************************ HIGHER ORDER FUNCTION

// function function1() {
//     console.log('Im a Higher order function');    
// }

// function function2() {
//     console.log('Im a Callback function');        
// }

// function1( function2() ); // function1 is a higher order fucntion bcuz it recieves a function as a value (params) so it's called higher order fucntion
// function1 ( function2() ); // funciton2 is a callback function bcuz it has been passed an as a argument

// example
// function add( callback, a, b) {
//     console.log(a + b);   
//     callback(30, 20) 
// }

// function subtract(num1, num2) {
//     console.log(num1 - num2);
// }

// add( subtract, 10, 20);


// *********************************VARIABLE DECLARATION HOISTING
/* Before code Execution - Declaration will come at top */
// var a;
// let b;
// const c;
// sample(){
// }
// let sample1

// example
// console.log( a );  // output undefined
// var a = 10;
// console.log( a );

// console.log( b );  // output undefined
// let b = 10;
// console.log( b );  // output reference error

// console.log( c );  // output reference error
// const a = 10;
// console.log( c );

// *********************************FUNCTION DECLARATION HOISTING

// sample(); // declaration goes to top line code, that's why it is working but it's possible only in named function not anonymous and arrow function. it is not possible

// function sample() { // initialization
//     console.log('Im in')
// }

// Hoisting is not possible in anonymous function
// let sample1;
// var sample1; hoisting is possible in var keyword - undefined

// sample1()  output refernece error
// let sample1 = function() {
//     console.log('Im sample 1');    
//  }


// errors types : ReferenceError, TypeError, SyntaxError


// *******************************CURRYING FUNCTION

// Uncurrying function - it is normal or regular function and it calls multiple argument
// function add(a,b,c) {
//     console.log(a+b+c);
// }
// add(10,20,30);

//Currying function - It can call single argument using chaining call
// function add(a) {
//     return function(b) {
//         return function(c) {
//             console.log(a+b+c);
//         }
//     }
// }

// add(10)(20)(30);  // It is called "chaining call"


// *********************************SELF INVOKE
// function normalFun() {
//     console.log('Code Executed');
// }
// normalFun();

// IIFE - Immediately Invoked Function Expression
// (function (){
//     console.log('Automatically or Initially Executed');
// })();
// (function (name, age){
//     console.log('Automatically or Initially Executed', name + age);
// })('Hello', 33);

//IT CAN'T CALL LIKE NORMAL FUNCTION




// ****************************CLOSURE
/* The Inner Function accessing variable from outer function */
/* I want to call inner function or inside function or nested function that's called Closure */

// function outerFunction() {
//     let outerVariable = "Im from Outer Scope";
//     function innerFunction() { //Inner Function
//         console.log( outerVariable );
//     }

//     return innerFunction; // it's value so don't need "()" like innerFunction()
// }

// // outerFunction(); // it won't give any output bcuz if function returns a function you need to assign to a variable.

// let innerFun = outerFunction();
// innerFun();






// ***********************************GENERATOR FUNCTION
/* It return multiple value but normal function don't return multiple value */

// function* generatorFunction(){
//     yield "First Value";  // pause & exit
//     yield "Second Value";  // pause & exit
//     yield "Third Value";  // pause & exit
//     return "Final Value";  // finish & complete
// }

// let generator = generatorFunction();
// console.log( generator.next() );  //output - { value: 'First Value', done: false } 
// // and it returns an iterative object like FOR statement and when it completes value it becomes done equal to true value = undefined
// console.log( generator.next() );  //output - { value: 'Second Value', done: false }
// console.log( generator.next() );  //output - { value: 'Third Value', done: false }
// console.log( generator.next() );  //output - if it's not return or no yield { value: undefined, done: true } if it's return { value: 'Final Value', done: true }

// example

// function* url() {
//     yield "https://";
//     yield "www.flipkart.com/";
//     yield "homepage";
// }

// let origin1 = url();
// console.log( origin1.next().value);
// console.log( origin1.next().value);
// console.log( origin1.next().value);



/**   ------------------------------------- DATA STRUCTURES */
// ****************************ARRAY
/* AN Array is a Data Structure used to store multiple values in a single variable */ 
/* It can hold various data types or different data types */ 

// let cars = ['bmw', 'audi', 'benz', 'hyundai'];  // Array Literal

// console.log( cars ); // you want access all

// console.log( cars[0]); // want access single value or element
 
// console.log( cars.length )  // if you want to access length

// console.log( cars[cars.length-1] ) // if you want access last element

// Array Constructor

// let newArray = new Array();  //Array() it is method or constructor or object

// newArray[0] = "First Value";
// newArray[1] = "Second Value";
// newArray[2] = "Third Value";

// console.log( newArray )


// Dense & Sparse Array



// *******************************OBJECTS
// let nickname = 'dominick';
// let userProfile = {
//     name : 'John',
//     age: 40,
//     work : function (){
//         console.log('Working in IT');
//         return "IT Job"
//     },
//     "email" : 'user@gmail.com',
//     [nickname] : 'dom',
//     ["subname"] : 'cena'
// }

// console.log( userProfile.work());
// let user = userProfile.work();
// console.log( user );

// console.log( userProfile.subname );




// ********************************** FOR IN & FOR OF
// for loop
// let arr = [10, 20, 30, 40];

// for (let i = 0; i<arr.length; i++) {
//     console.log( arr[i] );
// }

// For Of Loop - used for iterative arrays, strings and generator function
// forOf - it does not get a key or property, so it only takes value


// for (let iterative in object){ // syntax
// }

// let arr = [10, 100, 1000, 10000];
// for (let val of arr) {
//     console.log( val )
// }

// let strings = "JavaScript";
// for (let str of strings) {
//     console.log( str )
// }

// function* generatorFun() {
//     yield 200;
//     yield 400;
//     yield 600;
//     return 1000;
// }

// let generator = generatorFun();
// for (const val of generator) {
//     console.log( val )
// }


// For In Loop

// const person = {
//     name : 'Ibrahim',
//     age : 33,
//     data : ['abc' , 'xyz'],
//     nestedObject : {
//         childName : 'Dawood'
//     },
//     walk(){
//         return 'Data';
//     }
// }

// for (const key in person) {
//         console.log( person[key] );
//         // console.log( person[key]?.childName || null );
// }




// ******************************** SPREAD & REST OPERATOR
// spread operator - [...], {...} || rest parameter function - (...)
// let hobbies = ['cricket', 'football', 'baseketball'];
// let hobbies1 = ['walking', 'jumping'];

// let newArr = [...hobbies, ...hobbies1]; // swallow copy or merge array
// // let newArr = [hobbies, hobbies1]; // add two arrays and won't merge or copy

// console.log( newArr );

// let empDetail = {
//     empId : 'IQ123',
//     empName : 'Boss',    
// }

// let team = { ...empDetail, teamDesignation : 'UI Developer'};

// console.log( team );


// Rest Parameter or Rest Operator

// function restParams( arr ) {
//     console.log( arr );
// }
// restParams(1,2,3,4,5); // output = 1

// function restParams( ...arr ) {
//     console.log( arr );
// }
// restParams(1,2,3,4,5); // output = [1, 2, 3, 4, 5]

// function restParams( a, b, ...arr ) {
//     console.log( a, b, arr );
// }
// restParams(1,2,3,4,5); // output = 1 2 [3, 4, 5]




// *********************************************Destructuring
/* it will helpful to access the data when we pass the data from one file to another file */
// let [a,b] = arr;
// let {a,b} = obj;

// Array Destructuring

// let arr = [10, 20, 30, 40];
// // let [a, b] = arr;
// // if you want to get fist and last use below way
// let [a,,,d] = arr;
// console.log( a, d);

// now see Rest Operator
// let arr = [10, 20, 30, 4, 5, 6, 1, 8];
// let [a, b, ...rest] = arr; // andd this called REST Operator
// console.log(a, b, rest) //output - 10 20 [ 30, 4, 5, 6, 1, 8 ]

// nested array destructuring
// let nestedArr = [10, 20, [30, 40, [1, 2]]];

// let [a,b,[c,d, [a1, a2]]] = nestedArr;
// console.log( b, c, d, a1 );

// Object Destructuring
// let person = {
//     id : 'IQ123',
//     name : 'John'
// }

// let {id, name} = person;

// console.log( id );


// Nested Object Destructuring
// let nestObj = {
//     name : 'John',
//     age : 37,
//     bankDetails : {
//         accName : 'canara',
//         branch : 'erode'
//     }
// }

// let {age, bankDetails : { accName, branch }} = nestObj

// console.log( age, branch );





// *************************************************ARRAY METHOD

// Basic Array Methods - To Add and Remove elements - push(), pop(), shift(), unshift(), splice()
/* It will affect OG array */

// let arr = [100, 200, 300, 400];

// let poppedVal = arr.pop(); // output - remove last element

// // console.log( poppedVal, arr );  // output -

// arr.push(500, 600, 700);
// // console.log( arr )  // output - add in last element

// arr.shift();  // output - remove first element
// arr.unshift(500,800);  // output - add in first element
// console.log( arr )




// **************************************ARRAY METHOD
// concat, slice, fill, flat

// concat - clone array
// let arr = [10, 20, 30];
// let arr1 = [40, 50, 60];

// let newArr = arr.concat(arr1);
// let newArr1 = arr.concat(100, 200, 300);
// let newArr2 = [].concat(arr);

// arr[0] = 101;  // it affects og array(arr) only not newArr
// concat creates new array so doesn't affect og array and it has another another memory address

// console.log(newArr, newArr1, newArr2, arr);


// slice - 
// let arr = ['hello', 'javascript', 'react', 'python'];
// // let newArr = arr.slice(1);  // output = [ 'javascript', 'react', 'python' ]
// let newArr1 = arr.slice(1, 3);  // output = [ 'javascript', 'react', 'python' ]
// // slice - end value = -1 // (start, end -1)

// console.log(newArr1);


// flat
// let arr = [10, 20, 30, [40, 50]];
// let highNestedArr = [10, 20, 30, [40, 50, [60]]];

// arr.flat();

// // console.log(arr)  // same output [ 10, 20, 30, [ 40, 50 ] ] bcuz arr.flat(); it creates new array so if i want to know the return value, you need to assign new variable and then know

// let newArr = arr.flat();  // output = [ 10, 20, 30, 40, 50 ]
// console.log(newArr)

// let newArr1 = highNestedArr.flat(2);  // output = [ 10, 20, 30, 40, 50, 60 ]
// // if you know about nested array you can Infinity
// let newArr2 = highNestedArr.flat(Infinity);  // output = [ 10, 20, 30, 40, 50, 60 ]
// console.log(newArr2)


// fill - fill the value based on given value
// let arr = [10, 20, 30]

// // console.log( arr.fill(101)) // output = [ 101, 101, 101 ], it affects og array
// console.log( arr.fill(101, 0, 2)) // output = [ 101, 101, 30 ]



// ********************************* ARRAY METHOD
// reverse, sort, include, join & string

// sort
// let arr = [10, 20, 15, 1, 22, 2];  // output = [ 1, 10, 15, 2, 20, 22 ] // returns ASCII value 
// arr.sort();

// console.log(arr);

// reverse & includes
// let arr = [10, 20, 30, 4, 40];
// arr.reverse();  // output = [ 40, 4, 30, 20, 10 ]
// console.log(arr)
// console.log(arr.includes(40)) // true


// join
// let arr = [10, 20, 30];
// let joinedArr = arr.join('.')  //10.20.30
// console.log(joinedArr);


// *****************************************To FIND INDEX
// indexOf
// let arr = [10, 20, 30, 20, 30, 40];
// let foundIndex = arr.indexOf(20, 2)
// console.log(foundIndex);

//lastIndexOf
// let arr = [10, 20, 30, 20, 30, 40];
// let foundIndex = arr.lastIndexOf(20, 4)
// console.log(foundIndex);



// ************************************** HIGHER ORDER METHOD
// higer order methods - iterate the array value, advanced for loop version - array of object


// forEach
// let fruits = ['Apple', 'Orange', 'Graphes'];

// fruits.forEach((printFruit, i, arr) => {
//     console.log(printFruit, i, arr);
// });

// function printFruit(value, index, array) {
//     console.log(value, index, array)
// }



// map - it creates new array and return the value if no value return undefined and push the value if no value push undefined
// fruits.map((printFruit, i, arr) => {
//     console.log(printFruit, i, arr); 
// })
//  function printFruit(value, index, array) {
//     console.log(value, index, array)
// }

// const newArr = fruits.map(function(currentElement, i, arr){
//     return { id : i+1, fruit : currentElement} 
// })

// console.log( newArr );



// Chaining method

// let fruits = ['Apple', 'Orange', 'Graphes'];

// let arr = fruits.map( cEle => cEle).sort().fill('123')  // chaining method is possible
// let arr1 = fruits.forEach( cEle => cEle).sort().fill('123') // output = TypeError
// console.log( arr, arr1 )

// let arr = fruits.map( (cEle) => { return cEle == "Apple" })  // [true, false, false]
// let arr1 = fruits.forEach( (cEle) => {  return cEle == "Apple" })  // undefined
// console.log( arr );


// filter method - return mulitple values

// let employees = [
//     {name : 'John', salary : 15000},
//     {name : 'Adam', salary : 20000},
//     {name : 'Cope', salary : 7000},
// ]

// let filteredData = employees.filter(val=> val.salary > 8000); //it returns boolean value if its true push truthy value if its false does not push to array & it's also chaining method you can use
// console.log( filteredData );  // [ { name: 'John', salary: 15000 }, { name: 'Adam', salary: 20000 } ]


// find method - return single value or object
// let filteredData = employees.find((val)=> { return val.salary > 8000}); 
// console.log( filteredData );  // { name: 'John', salary: 15000 }





// ************************************ARRAY METHOD
// sort, some, every

//sort() - comparefn
// let arr = [10, 1, 20, 30, 15, 40];
// arr.sort((a,b)=> {return a-b});  // ascending
// console.log( arr );

// a - b => positive, a>b => swapping
// a - b => negative, a<b => no swapping


// a - b => 10 - 1 => 9 => [1, 10, 20, 30, 15, 40];
// a - b => 10 - 20 => -10 => [1, 10, 20, 30, 15, 40];
// a - b => 20 - 30 => -10 => [1, 10, 20, 30, 15, 40];
// a - b => 30 - 15 => 15 => [1, 10, 20, 15, 30, 40];
// a - b => 30 - 40 => -25 => [1, 10, 20, 15, 30, 40];


//descending
// b - a => positive => swapping
// b - a => negative => no swapping

// let arr = [10, 1, 20, 30, 15, '40'];
// arr.sort((a,b)=> {return b-a}); 
// console.log( arr );


// some() - predicate
// some - same as logical OR
// let arr = [10, 1, 20, 30, 15];
// let newArr = arr.some((val, i, arr) =>  {
//     return val%2 == 0
// })
// // console.log( newArr1); // true

// // every - same as logical AND
// let newArr1 = arr.every((val, i, arr) =>  {
//     return val%2 == 0
// })
// // console.log( newArr1); // false


// reduce
// let arr = [10, 1, 5, 4, 6];

// // 10 + 1 + 5 + 4 + 6 = 26
// let totalValue = 0;

// for (let i = 0; i < arr.length; i++) {
//     totalValue = totalValue + arr[i];   
//     // 0        = 0 + 10 
//     // 10       = 10 + 1 
//     // 11       = 11 + 5 
//     // 16       = 16 + 4
//     // 20       = 20 + 6
//     // iteration stop
//     // final = 26
// }

// console.log(totalValue);

// let totalValue1 = arr.reduce((acc, cElement, index, array) => { return acc + cElement}, 0)
// // if u understand above line leave it if u don't understand read below line
//       // result = [,,]reduce((previousVal, currntEle, index, arr) => { return previousVal + currntEle}, 0)
//       //                       totalValue, arr[i], i, arr                      totalValue + arr[i], => initialValue

//       // 1st => acc + cElement => 0 + 10 => 10
//       // 2nd => 10 + 1 => 12
//       // 3rd => 12 + 5 => 16
       
// console.log(totalValue1);

// let employees = [
//     {name : 'John', salary : 15000},
//     {name : 'Adam', salary : 20000},
//     {name : 'Cope', salary : 7000},
// ]

// let reducerValue = employees.reduce((acc, cElement) => { return acc + cElement.salary}, 0)
// console.log( reducerValue );  // 42000




// ****************************************STRING MANIPULATE

// charAt
// let str = "Hello World";
// console.log( str.charAt(1));  // e

//charCodeAt - to know ascii value
// let str1 = "Javascript";
// console.log( str1.charCodeAt(2) );

//concat
// let newstr = str.concat( str1 );
// if u want space
// let newstr = str.concat( " ", str1 );
// console.log( newstr );

//includes
// let str = "Java";
// console.log( str.includes('a', 1));
// console.log( str.includes('a'));

//indexOf  - find the index value
// let str = "Javascript";
// console.log( str.indexOf('a', 2));

//indexOf  - find the index value
// let str = "Javascript";
// console.log( str.lastIndexOf('a', 2));  // 1 st index

//repeat
// let str = "Javascript";
// console.log( str.repeat(3));  // JavascriptJavascriptJavascript

//replace  / replaceAll
// let str = "Js is a script lang - Js";
// console.log(str.replace("Js", 'Javascript'));  // Javascript is a script lang - Js
// console.log(str.replaceAll("Js", 'Javascript'));  // Javascript is a script lang - Javascript

//slice
// let str = "Single Thread";
// console.log( str.slice(3));  // gle Thread
// console.log( str.slice(3, 8));  // gle T
// console.log( str.slice(-3));  // ead

//substring & substr
// let str = "Single Thread";
// console.log( str.substring(3));  // gle Thread
// console.log( str.substring(3, 8));  // gle T
// console.log( str.substring(-3));  // Single Thread // but this negative value doesn't reverse it starts in 0th index
// // if this value greater than end value it will swap
// console.log( str.substring(8, 0));  // Single T

//split
// let str = "My name is Iron-Man";
// console.log( str.split(""));  // ['M', 'y', ' ', 'n', 'a', 'm', 'e', ' ', 'i', 's', ' ', 'I', 'r', 'o', 'n', '-', 'M', 'a', 'n']
// console.log( str.split(" "));  // [ 'My', 'name', 'is', 'Iron-Man' ]
// console.log( str.split(" ", 2));  // [ 'My', 'name' ]
// console.log( str.split("-"));  // [ 'My name is Iron', 'Man' ]

// stratsWith
// let str = "My name is Iron-Man";
// console.log( str.startsWith("M"));  // true
// console.log( str.startsWith("n",3));  // true
// console.log( str.startsWith("N",3));  // false
// console.log( str.startsWith("M",5));  // false
// console.log( str.startsWith("name",3));  // true

// endsWith
// console.log( str.endsWith("n"))  // true
// console.log( str.endsWith("n",str.length))  // true // thid end value based on length not index
// console.log( str.endsWith("Iron", str.length-4))  // true

// toLowerCase
// let str = "My name is Iron-Man";
// console.log( str.toLowerCase());  // my name is iron-man
// // toUpperCase
// console.log( str.toUpperCase());  // MY NAME IS IRON-MAN

// trim
// let str = "   Get Ready for    Game  ";
// console.log( str );  //    Get Ready for    Game
// console.log( str.trim() );  // Get Ready for    Game 

// trimStart / trimRight / trimEnd / trimLeft






// ************************************ DATE OBJECTS / MATH OBJECTS

//  Math.abs(x)
// console.log( Math.abs(10) );  // 10
// console.log( Math.abs(0) );  // 0
// console.log( Math.abs(-10) );  // -10
// console.log( Math.abs(-50) );  // -50

// Math.sign(x)
// console.log( Math.sign(10) );  // 1
// console.log( Math.sign(0) );  // 0
// console.log( Math.sign(-10) );  // -1
// console.log( Math.sign(-50) );  // -1

// Math.sqrt(x)  - square root
// console.log( Math.sqrt(4) ); // 2
// console.log( Math.sqrt(8) ); // 2.8284271247461903
// console.log( Math.sqrt(25) ); // 5 // exmaple 5 * 5 = 25 // so two 5

// Math.cbrt(x)  - cube root
// console.log( Math.cbrt(8) ); // 3

// Math.pow(base, exponent)  - to find the power value
// console.log( Math.pow(2, 3));  // 8
// console.log( Math.pow(5, 3));  // 125

// Math.min(...values)
// let arr = [2,5,10,3,4,100];
// console.log( Math.min( ...arr ) );  // 2
// console.log( Math.min( ...arr, 20, 8, -1, 0 ) );  // -1

// // Math.max(...values)
// console.log( Math.max( ...arr ) );  // 100
// console.log( Math.max( ...arr, 20, 8, -1, 0 ) );  // 100

// Math.random()
// // console.log( Math.random() );  // 0.6664071329343406 - random value
// let randomVal = Math.random()*100; // 70.95743909142753 // it gives from 0 to 100
// // want to set digits manually
// console.log( randomVal.toFixed(2) );

// Math.ceil(x)
// console.log( Math.ceil(2.1) ); // 3
// console.log( Math.ceil(1.99) ); // 2

// Math.floor(x)
// console.log( Math.floor(2.1) ); // 2
// console.log( Math.floor(1.99) ); // 1

// Math.round(x)
// console.log( Math.round(2.49) );  // 2
// console.log( Math.round(2.51) );  // 3

// Math.trunc(x)  - it removes decimal val and also round the val
// console.log( Math.round(2.49) );  // 2
// console.log( Math.round(5.49) );  // 5
// console.log( Math.round(5.50) );  // 6



// Date.getFullYear()
// let date = new Date();
// console.log( date )   // 2025-12-17T10:45:20.675Z
// console.log( date.getFullYear() );  // 2025

// Date.getMonth()  - getmonth gives current month but it'based on index so make +1
// console.log( date.getMonth() );  // 11
// console.log( date.getMonth() + 1 );  // 12 // currnt month

// Date.getDate()
// console.log( date.getDate()); // 17

// Date.getHours()
// console.log( date.getHours()); // 16 // based on 24 hours

// Date.getMinutes()
// console.log( date.getMinutes());

// Date.getSeconds()
// console.log( date.getSeconds());

// Date.setFullYear(year, month, day) - it will affect og method or object
// date.setFullYear(2024, 8, 11)  // 2024-09-11T10:52:19.204Z
// console.log( date );
// date.setFullYear(2024)  // 2024-09-11T10:52:19.204Z
// console.log( date );  // 2024-12-17T10:53:35.476Z

// Date.setMonth(month, day)
//  date.setMonth(12, 5);  // 2026-01-05T10:57:07.262Z
//  console.log(date);

// console.log( date.toDateString() );  // Wed Dec 17 2025
// console.log( date.toLocaleString() );  // 12/17/2025, 4:29:40 PM
// console.log( date.toLocaleDateString() );  // 12/17/2025
// console.log( date.toLocaleTimeString() );  // 4:29:40 PM
  
// Date.setDate(date)





// ************************************** OBJECT MANIPULATION
// what is prototypal inheritance? - can access the methods directly from other objects
// defaultly prototypes has many methods like create, assign etc..,
// let person = {
//     name : 'John',
//     age : 30
// }

// console.log( person );  // { name: 'John', age: 30 } // in node
// console.log( person );  // Object age: 30, name: 'John' > [[Prototype]]: Object // in browser

// Object.create

// let newObj = Object.create( person )  // we can sync the objects to prototype
// newObj.location = 'tamilnadu'  // we can create new property/key
// console.log( newObj );  // {}
// console.log( newObj.__proto__ );  // { name: 'John', age: 30 }
// console.log( newObj.age );  // 30
// console.log( Object.getPrototypeOf( newObj ) );  // { name: 'John', age: 30 }


// Object.assign
// let person1 ={
//     salary: 10000,
//     role : "frontend developer"
// }
// let newObj = Object.assign( person, person1);
// let newObj = Object.assign( person, {salary: 20000});
// console.log( newObj );

// Object.entries
// it'll convert multi dimensional array
// it'll convert from object literal to array literal
// let multiArr = Object.entries( person );  // [ [ 'name', 'John' ], [ 'age', 30 ] ]
// console.log( multiArr );
// // if u want to push some value, u need to push like ['abc']
// multiArr.push( ['subname', 'jospeh'] );
// console.log( multiArr );

// // Object.fromEntries
// // it'll convert from array literal to object literal
// let newObj = Object.fromEntries( multiArr );
// console.log( newObj );

// Object.keys
// let newObj = Object.keys( person );
// console.log( newObj );  //[ 'name', 'age' ]

// Object.values
// let newObj = Object.values( person );
// console.log( newObj );  // [ 'John', 30 ]

// Object.freeze
// let employees = {
//     eName : 'Jospeh',
//     eRole : 'web developer'
// }

// Object.freeze( employees );
// employees.age = 33; // age didn't add
// employees.eName = 'John';  // even name can't change
// console.log( employees );  // { eName: 'Jospeh', eRole: 'web developer' } // same thing


// // Object.isFrozen
// // check if objects is freezed or not
// let checkEmployeeObj = Object.isFrozen( employees );
// let checkPersonObj = Object.isFrozen( person );
// console.log( checkEmployeeObj );  // true
// console.log( checkPersonObj );  // false






// ****************************************this_call_apply_bind

//this
// let employees = {
//     name : 'Joseph',
//     age: 33,
//     introYourSelf: function(a, b){
//         console.log(a + b);  // 30
//         // if u want to call name property, u should use 'this' in anonymous function
//         console.log(a + b + this.name)  // 30Joseph
//     }
// }

// // console.log( employees.name ); // Joseph
// employees.introYourSelf(10, 20) // 30

// name = 'Adam'; // undeclared varibale
// var name = "Adam";
// let name = "Adam";

// let employees = {
//     name : 'Joseph',
//     age: 33,
//     introYourSelf: (a, b) => {
//         // console.log(a + b);  // 30
//         // if u want to call name property, u should not use 'this' in arrow function bcuz it consider global varibale only but remember u can see only in window not in node js
//         console.log(this.name)  // NaN
//     }
// }

// // console.log( employees.name ); // Joseph
// employees.introYourSelf(10, 20) // 30

// call
// let person = {
//     name : 'John',
//     age : 30
// }

// let employees = {
//     eName : 'john',
//     eRole : 'developer',
//     introYourSelf: function(a,b) {        
//         console.log(this.name + this.age + (a+b));        
//         // if using return - this is for bind example c below
//         return "Hello"
//     }
// }

// employees.introYourSelf(); // won't work, it's called from other property of object
// // want to call from other property of object
// employees.introYourSelf.call(person, 20, 30);  // John30
// // apply - no major diff compare to call() but arguments should pass via array
// employees.introYourSelf.apply(person, [20,30])
// // bind
// // same as call() but it'll work while returning the value or else
// // employees.introYourSelf.bind(person, 20, 30)
// //if using return
// let sampleBind = employees.introYourSelf.bind(person, 20, 30)
// console.log( sampleBind() );





// **********************************************DEEP SHALLOW COPY
// before going to deep, shallow copy, need to know memory management, how does the memory allocate on each varibale. how does the value assign on each varibale //
//callByValue , callByReference - completely based on primitive & non-primitive value

// first of all we need to know what is stack and heap
// stack - to store primitive values, //it only store primitive values
// heap - to store non-primitive values, // object, array, function

/* Call By Value

    // Memory Management

    Stack (Before Modification)
    
    | Address | Variable | Value |
    |---------|----------|-------|
    | 0*100   |    x     |   10  |
    | 0*104   |    y     | x = 10 |

    Stack (After Modification)
    
    | Address | Variable | Value |
    |---------|----------|-------|
    | 0*100   |    x     |   20  |
    | 0*104   |    y     | x = 10 |
    
*/

// example 
// let x = 10;
// let y = x;
// // check stack modification
// x=20;

// console.log(x, y);  // 20 10
// y variable's value doesn't change, bcuz both are unique address


// call by reference
// Reference is a object, array. A Heap memory will create, when a reference pass to another variable 

// Heap
/* Call By Reference

    Stack Memory
    
    | Variable         | Value -> Reference (Address) |
    |------------------|---------------------|
    | originalObject   |    0*001            |    


    Heap Memory

    | Address         | Object               |
    |-----------------|----------------------|
    | 0*001           | { name : 'abc' } |    
    
*/

// when we create object literal or array literal, it'll store on heap memory
// let obj = {
//     name : 'Yusuf',    
// }

// let arr = [1, 2, 3];

/*  Heap Memory

    | Address         | Object               |
    |-----------------|----------------------|
    | 0*001           | { name : 'Yusuf' }   |   
    | 0*002           | [1, 2, 3]            |   
    

    Stack Memory
    
    | Address  | Variable         | Value -> Reference (Address) |
    |----------|------------------|-------------------_----------|
    | 0*100    | obj              |    0*001                     |    
    | 0*104    | arr              |    0*002                     |    
*/

// after i assign to another(obj2) variable, obj2 address | variable store in stack memory, it has unique address, but it has same value address

// let obj2 = obj;

/*    Stack Memory
    
    | Address  | Variable         | Value -> Reference (Address) |
    |----------|------------------|------------------------------|
    | 0*100    | obj              |    0*001                     |    
    | 0*104    | arr              |    0*002                     |    
    | 0*108    | obj2             |    obj = 0*001               |    

    /*  Heap Memory

    | Address         | Object               |
    |-----------------|----------------------|
    | 0*001           | { name : 'Yusuf' }   |   
    | 0*002           | [1, 2, 3]            |  
*/

// after i change some value on obj2, definitly it'll affect og obj because heap memory's address is same. let's check
// obj2.name = 'Ibrahim';
// console.log( obj, obj2);  // { name: 'Ibrahim' } { name: 'Ibrahim' }

/*  Heap Memory

    | Address         | Object               |
    |-----------------|----------------------|
    | 0*001           | { name : 'Ibrahim' } |   
    | 0*002           | [1, 2, 3]            |  

    // same address in stack value so it'll affect and changed on both variable's value
*/


// Deep Copy
// It assumes independent copy - so it won't affect og variable

// Primitive value

// let x = 10;
// let y = x;

// x = 20;
// console.log(x, y);


// // Non-primitive value

// let obj = {
//     name : 'Ashik',
//     role : 'Full stack Developer'
// }

// // let obj2 = obj; // this way will affect og varibale

// let obj2 = {...obj}  // but this way won't affect og variable
// obj2.name = 'Yusuf';

// console.log(obj, obj2);  // { name: 'Ashik', role: 'Full stack Developer' } { name: 'Yusuf', role: 'Full stack Developer' }


// Object - Shallow Copy

// let person = {
//     name : 'Ashik',
//     role : 'Developer',
//     hobbies : {
//         cricket : 't20 player',
//         football : '60 mins'
//     }
// }

// let person2 = {...person};
// now u can change primitive values like
// person.role = 'UI Developer'
// console.log( person, person2);   // role only changed ok fine, but if u want to change nested object it will affect both variables value
// person.hobbies.cricket = 'ODI Player';
// console.log( person, person2 );  // changed to both, but i don't want that, want only og or other variables value change, so use below way, pls comment above code and execute below code

// let person2 = { ...person, hobbies : { ...person.hobbies } }
// person.role = 'UI Developer';
// person.hobbies.cricket = "ODI Player";
// console.log( person, person2 ); // it is a deep copy, independent copy. changed person object's value only


// another way to do deep opy

// let person = {
//     name : 'Ashik',
//     role : 'Developer',
//     hobbies : {
//         cricket : 't20 player',
//         football : '60 mins'
//     }
// }   

// let newObj = JSON.parse( JSON.stringify(person) );
// person.role = "Full stack developer";
// person.hobbies.cricket = "ODI Player";

// console.log( person, newObj);



// Array - Shallow copy

// let arr = [1, 2, 3, [4, 5, 6]];

// let newArr = JSON.parse( JSON.stringify(arr) ); -> this is called Deep Copy. If array has nested array but speard the whole array that is called shallow copy

// arr[0] = "One";
// arr[3][2] = "Five";

// console.log( arr, newArr );  // this is called independent, output = [ 'One', 2, 3, [ 4, 5, 'Five' ] ] [ 1, 2, 3, [ 4, 5, 6 ] ]






// ****************************************************SYNCHRONOUS VS ASYNCHRONOUS

// function f1(){
//     console.log('First');    
// }
// function f2(){
//     console.log('Second');    
// }
// function f3(){
//     console.log('Third');    
// }

// f1();
// // f2();
// setTimeout(f2, 2000);
// f3();

// SYNCHRONOUS
/* it is order based like queue, execute f1 fn, execute f2 fn but loading so wait, so third fn also waiting. when will the f2 fn execute afterthat execute f3 fn  */
// ASYNCHRONOUS
/* It is task based like schedule, execute f1 fn, execute f2 fn but loading so, it doesn't hold f3 fn, execute f3 fn and then execute f2 fn */

// Need to Know
// Call Stack | Web API | Call Queue | Event Loop

// Call Stack - Normally a function does in call stack like execute and remove, execute and remove, execute and remove.
// Call Queue - Hold the asynchronous function when the call stack clear then it will swift to call stack.
// Web API    - When a function is in asynchronous, that fn will be pushed to Web API, Web API will push that fn to Call Queue
// Event Loop - It will check whether the call stack is in being executed or is in empty, if empty is true, then check call back queue there are any waiting fn, if true the fn will be pushed to call stack. it is called Event Loop

// Example
// Call Stack ---> (if async) ---> Web API ---> Call Back Queue ---> Event Loop


// Event Loop --> 
// Micro Task Queue - First Priority
    //Promise
    
// Macro Task Queue - Second Priority
    //setTimout
    //setInterval






// ****************************************************************** PROMISE

/** Promise have three states - Resolve, Reject, Pending */

// let newPromise = new Promise((resolve, reject)=>{

//     let dataRecieved = true;

//     if(dataRecieved) {
//         resolve("Data Recieved");
//     } else {
//         reject("Data not recieved")
//     }
// })

// // how to manage this newPromise method/object/constructor use below format
// // if its true goes to then block or if false goes to catch block
// // newPromise.then( console.log ).catch(console.log );

// // and we can get another way to handle
// // chaining call
// // newPromise.then().catch();
// newPromise.then( (message)=>{
//      console.log('Successfully : ',message)
// })
// .catch( (error)=> {
//     console.log('Failed : ',error)}
// )
// .finally(()=> {
//     console.log("END");    
// });






// ***************************************************************ASYNC & AWAIT
/* async-await is more easy than promise. it handling resolve but incase handling reject, u can use try catch block for reject, it means Exception handling/Error handling */

// let newPromise = new Promise((resolve, reject)=> {
//     let dataRecieved = false;

//     if(dataRecieved) {
//         resolve("Data Recieved")
//     } 
//     else {
//         // reject("Data not recieved")
//         // alternatively can pass an error
//         throw new Error("Data Error");
//     }
// } )

// async function executePromise() {
//     try{
//         let message = await newPromise;
//         console.log( message );    
//     }
//     catch(error) {
//         console.log( error.message );
        
//     }
// }
// // newPromise.then((message)=> console.log(message));
// // console.log( message ); 
//  executePromise();
// console.log( 'message' );






// ************************************************************ FETCH API

// promise way
// fetch("https://fakestoreapi.com/users")
//     .then((response)=> {
//         if(!response.ok) {
//             throw new Error("Data not found");            
//         }
//         return response.json()                
//     }).then((data)=>{
//         console.log(data);        
//     })
//     .catch((error)=>{
//         console.log(error.message);        
//     })


//async-await

// async function fetchData() {
//     try {
//         let response = await fetch("https://fakestoreapi.com/users");
// // post,put
        // let response = await fetch("https://fakestoreapi.com/users",{
        //     method : 'POST'});


//         if(!response.ok){
//             throw new Error("Data not found");
//         }
//         let data = await response.json(); // because it returns promise

//         console.log( data )
//     }
//     catch(error) {
//         console.log(error.message);        
//     }
// }
// fetchData()







// ************************************************************ MODULES


// ************************************************************ DOM

/** DOM is a programming interface - we can change the browser's static content using javascript that is called DOM */
/** DOM tree ---->>>> window -> document -> html -> head, body -> head -> invisible tags -> meta, title. body -> h1, p */
/** DOM Techniques has three types -> selecting elements, traversing elements and manipulating elements */
/** selecting elements - we can select html's tags */
/** traversing elements - we can select html's from tags to tags - example -> can access child tags using parents tags -> div -> h1, p, input */
/** manipulating elements - we can change the contents using selected tags */



// *********************************************************** EVENT HANDLER / EVENT LISTENER