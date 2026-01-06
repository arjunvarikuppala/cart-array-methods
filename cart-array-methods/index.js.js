//Test Data : 
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];
/*
Tasks:
    
Use filter() to get only inStock products
Use map() to create a new array with:  { name, totalPrice }
Use reduce() to calculate grand total cart value
Use find() to get details of "Mouse"
Use findIndex() to find the position of "Keyboard" */

//1.Use filter() to get only inStock products
 let result=cart.filter(v=>v.inStock===true)
 console.log(result);
  
// Use map() to create a new array with:  { name, totalPrice }

let totalSum = cart.reduce((acc, item) => acc + item.price, 0);

let result2 = cart.map(item => ({
  name: item.name,
  totalprice: totalSum
}));

console.log(result2);

//3.Use reduce() to calculate grand total cart value
  let result3=result2.reduce((acc,e)=>acc+e.totalprice,0);
  console.log('grand total cart value',result3);


//4.Use find() to get details of "Mouse"
let x = cart.find(v => v.name==="Mouse");
console.log(x);

//5.Use findIndex() to find the position of "Keyboard" */
let index = cart.findIndex(v => v.name === "Keyboard");
console.log(index);
