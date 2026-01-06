console.log('welcome brother !!');
//functions
//it is a resuable block of code;
console.log("----------------------------------------------------------");

function sum(a,b){
    return a + b;
}
 //function calling 
 console.log(sum(2,3));

 //console.log(typeof(console.log()));
 function largest(a,b,c){
    if(a>=b && a>=c){
        return a;
 }
 else if(b>=a && b>=c){
    return b;
 }  else{
    return c;
 }
}
let c =largest(27,300000,9);
console.log(c);
 
let totalbill=0;
totalbill=totalbill+500;
totalbill+=1200;
totalbill-=200;
let dis=(totalbill/100)*18;
totalbill+=dis;
console.log(totalbill);
console.log("----------------------------------------------------------");
//operators 
  
let a=10,b=90;
console.log(a+b);
console.log(a-b);
console.log(a==b);


//control satatements
let user='login';
if(user!='login'){
console.log("please login to continue");
}
else{
    console.log("welcome brother !!'");

}
//
let price=1299;
let s;
if(price<500){
    s="budget course";

}else if(price>=500 && price<=100){
  s="standard course";

}else if(price>1000){
//console.log("premium course");
s="premium course";
}
console.log(s);

// 
console.log("----------------------------------------------------------");





