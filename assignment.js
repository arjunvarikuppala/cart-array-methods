/*Scenario : You are managing a logged-in user’s profile in a web application.

Test data: */
const user = {
  id: 101,
  name: "Ravi",
  email: "ravi@gmail.com",
  role: "student",
  isActive: true
};

/*Tasks:
    
Read and print the user’s name and email
Add a new property lastLogin: "2026-01-01"
Update role from "student" to "admin"
Delete the isActive property
Use Object.keys() to list all remaining field */

console.log('user name:',user.name,'emale:', user.email);
user.lastLogin="2026-01-01";
user.role="admin";
delete user.isActive;
 console.log(Object.keys(user));


 /*Scenario 2 : Marks are stored subject-wise for a student. */

const marks = {
  maths: 78,
  physics: 65,
  chemistry: 82,
  english: 55
};

/*Tasks:
    
Calculate total marks
Calculate average marks
Find the highest scoring subject
Add a new subject computer: 90 */
 
let sum=0;
for(let i=0;i<values.length;i++){
  sum+=values[i];
}
console.log(sum);