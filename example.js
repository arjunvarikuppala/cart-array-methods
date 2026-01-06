let student =[
    
    { sno:1, name:'ravi',age:21},
    { sno:2, name:'vikas',age:19},
    { sno:3, name:'manoj',age:15},
    { sno:4, name:'madhu',age:30},
];
//students whos marks are >70
let result=student.filter(v=>v.age>20)
console.log(result);
// increment the age of manoj ny 2;
 let inage=student.map(v=>{
    if(v.name==='manoj'){
        return v.age=v.age+2; // 17 

    }
 })
 console.log(inage);
   

/* let result2=student.map(v=>student.name ==='manoj'? student.age+2:student.age);
 console.log(result2); */

let result2 = student.map(v => 
    v.name === "manoj" ? v.age + 2 : v.age //19
);

console.log(result2);

let r2=student.filter(v=>v.sno>=1)
console.log(r2);

let e=student.reduce((acc,ele)=>acc+ele.age);
console.log(e)


let totalAge =student.reduce((sum, s) => {
    return sum + s.age;
}, 0);

console.log(totalAge); 
//
/*Assignment 1: Daily Temperature Analyzer
----------------------------------------
Scenario : You are analyzing daily temperatures recorded by a weather app.

Test data: */
const temperatures = [32, 35, 28, 40, 38, 30, 42];

/*Tasks:
    1. filter() temperatures above 35
    2. map() to convert all temperatures from Celsius → Fahrenheit
    3. reduce() to calculate average temperature
    4. find() first temperature above 40
    5. findIndex() of temperature 28 */
    
//1. filter() temperatures above 35
    let z=temperatures.filter(v=>v>35);
    console.log(z);

    //2. map() to convert all temperatures from Celsius → Fahrenheit
     let y=temperatures.map(v=>v+33.8)
     console.log(y);
//3. reduce() to calculate average temperature
     let x=temperatures.reduce((acc,ele)=>acc+ele)/temperatures.length;
     console.log(x);
     // 4. find() first temperature above 40
let su=temperatures.filter(v=>v>40);
    console.log('first temperature above 40',su[0]);

//5. findIndex() of temperature 28 */
for(let i=0;i<temperatures.length;i++){
    if(temperatures[i]==28){
        console.log('index of 28',i);
    }
}


