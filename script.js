let students = [];


function login(){

let user = document.getElementById("username").value.trim();
let pass = document.getElementById("password").value.trim();

if(user === "admin" && pass === "1234"){

document.getElementById("loginPage").style.display="none";
document.getElementById("dashboard").style.display="block";

loadCSV();

}else{

alert("Wrong Username or Password");

}

}



function loadCSV(){

Papa.parse("student_dataset_large.csv",{

download:true,
header:true,
skipEmptyLines:true,

complete:function(results){

students = results.data;

displayStudents(students);

updateStats(students);

}

});

}



function displayStudents(data){

let table="";

data.forEach(function(s){

if(!s.Name) return;

let feeClass = s.FeesStatus === "Pending" ? "pending" : "paid";

table += `
<tr class="${feeClass}">
<td>${s.Name}</td>
<td>${s.Roll}</td>
<td>${s.Department}</td>
<td>${s.Section}</td>
<td>${s.Year}</td>
<td>${s.Division}</td>
<td>${s.FeesStatus}</td>
</tr>
`;

});

document.getElementById("studentList").innerHTML = table;

}



function searchStudent(){

let input = document.getElementById("search").value.toLowerCase();

let filtered = students.filter(function(s){

if(!s.Name) return false;

return(

s.Name.toLowerCase().includes(input) ||
String(s.Roll).includes(input) ||
s.Department.toLowerCase().includes(input)

);

});

displayStudents(filtered);

updateStats(filtered);

}



function filterDepartment(){

let dept = document.getElementById("departmentFilter").value;

if(dept === "all"){

displayStudents(students);
updateStats(students);
return;

}

let filtered = students.filter(function(s){

return s.Department === dept;

});

displayStudents(filtered);

updateStats(filtered);

}



function updateStats(data){

let total = data.length;

let paid = data.filter(s => s.FeesStatus === "Paid").length;

let pending = data.filter(s => s.FeesStatus === "Pending").length;

document.getElementById("totalStudents").innerText = "Total Students: " + total;

document.getElementById("paidFees").innerText = "Fees Paid: " + paid;

document.getElementById("pendingFees").innerText = "Fees Pending: " + pending;

}