//filter (selection)
//map(modification/transformation)

let marks=[10,40,56,38,67,89]
let result=marks.filter(v=>v>80);
console.log(result);


let marks1=[10,40,56,38,67,89]
let result1=marks1.map(v=>v+20);
console.log(result1);
// reduce (aggregaion )
// sum of the marks
let e=marks.reduce((acc,ele)=>acc+ele);
console.log(e);

//smallest number in the marks 
  let s=+Infinity
for(let i=0;i<marks.length;i++){
    if(marks[i]<s){
        s=marks[i];
        console.log(s);
    }
}
let sa=marks.reduce((acc,ele)=>Math.min(acc,ele));
console.log(sa);



// find index of 23 

let totalAge = students.reduce((sum, s) => {
    return sum + s.age;
}, 0);

console.log(totalAge);
