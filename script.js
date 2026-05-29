// Contact Form Validation

document.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

let name =
document.getElementById("name").value.trim();

let email =
document.getElementById("email").value.trim();

let message =
document.getElementById("message").value.trim();

let result =
document.getElementById("formMessage");

let emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(name==="" || email==="" || message===""){
    result.innerHTML="Please fill all fields";
    result.style.color="red";
}
else if(!emailPattern.test(email)){
    result.innerHTML="Enter a valid email";
    result.style.color="red";
}
else{
    result.innerHTML="Form Submitted Successfully!";
    result.style.color="green";
}

});

// Dynamic To-Do List

function addTask(){

let taskInput =
document.getElementById("taskInput");

let task = taskInput.value.trim();

if(task===""){
    alert("Enter a task");
    return;
}

let li =
document.createElement("li");

li.innerHTML =
`${task} <button onclick="this.parentElement.remove()">Delete</button>`;

document.getElementById("taskList")
.appendChild(li);

taskInput.value="";
}