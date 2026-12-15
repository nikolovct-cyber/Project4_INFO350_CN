//Constantine Nikolov
//INFO350-002
//Project 3

//store userData in newUserProfile function to access when function is called/closure
function newUserProfile(){
  var userData ={
    name: "",
    email: "",
    favColor: ""
  };

  return function(name, email, favColor){
    userData.name = name;
    userData.email = email;
    userData.favColor = favColor;

    return userData;
  };
}

var saveNewProfile = newUserProfile();

//retrieves user data
const form = document.getElementById('user-form');
const displayName = document.getElementById('display-name');
const displayEmail = document.getElementById('display-email');
const displayColor = document.getElementById('display-favColor');

//puts name, email, favColor, message elements on user profile when submit button is clicked. Try/catch to ensure user enters all field and valid email
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const favColor = document.getElementById('favorite-color').value;
  const message = document.getElementById('message');

  try {
    if (name == "" || email == "" || favColor == ""){
      throw new Error("All fields must be filled in.");
    }
    if (!email.includes("@")){
      throw new Error("Valid email required.");
    }
  
  
  var profile = saveNewProfile(name, email, favColor);
 
  displayName.textContent = name;
  displayEmail.textContent = email;
  displayColor.textContent = favColor;

  message.textContent = "Profile updated.";

} catch (error){
  message.textContent = error.message;
}
});

//Array of tasks
var tasks = [
  {
    id: 1,
    task: "Finish Quiz",
    completed: false
  },
  {
    id: 2,
    task: "JavaScript practice",
    completed: true
  }
];

//Retrieve To-Do-List tasks
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

//Diplay the tasks in the To-Do-List
function displayTasks(){
  taskList.innerHTML = "";
  tasks.forEach(function(task){
    taskList.innerHTML += "<p>" + task.task + "</p>";
  });
}
displayTasks();


//Allows user to add new tasks to To-Do-List 
taskForm.addEventListener('submit', function(event) {
    event.preventDefault();

    let newTask = taskInput.value;

    tasks.push({
        id: tasks.length + 1,
        task: newTask,
        completed: false
    });

    taskInput.value = "";

    displayTasks();
});

//goes through To-Do-Lists and finds tasks that are completed / filter()
document.getElementById('show-completed-tasks').addEventListener('click', function() {
  var completedTasks = tasks.filter(function(task){
    return task.completed == true
  });

tasks = completedTasks;
displayTasks();
});

//sorts tasks in To-Do-List / sort()
document.getElementById('sort-tasks').addEventListener('click', function(){
  tasks.sort(function(a, b){
    return a.task.localeCompare(b.task);
  });
  displayTasks();
})

//JSON parse and stringify
var jsonTasks = JSON.stringify(tasks);
console.log(jsonTasks);

var javaTasks = JSON.parse(jsonTasks);
console.log(javaTasks);

//Fetch user data from API
async function getUsers(){
  var apiUsers = document.getElementById("user-list");
  var apiData = document.getElementById("api-message");

//Loading message
apiData.textContent = "Loading User Data...";
apiData.style.color = "orange";
apiUsers.innerHTML = "";

//Try...catch when displaying users from API
try{
  var response = await fetch("/api/items");

  if(!response.ok){
    throw new Error("Could not load users.");
  }

  var users = await response.json();

  //Check for empty API
  if (users.length == 0){
    apiData.textContent = "No users found.";
    return;
  }

  //Diplay users
  users.forEach(function(user){
    var userProfileCard = document.createElement("div");
    userProfileCard.classList.add("api-user");
    
    var userName = document.createElement("p");
    userName.textContent = user.name;

    var userEmail = document.createElement("p");
    userEmail.textContent = user.email;

    userProfileCard.appendChild(userName);
    userProfileCard.appendChild(userEmail);
    apiUsers.appendChild(userProfileCard);

  });

  apiData.textContent = "Users loaded.";
  apiData.style.color = "blue";

} catch (error) {
  apiData.textContent = "Unable to load users. Try Again";
  apiData.style.color = "red";
  console.log(error)
}
}

//Load users from API when button click
document.getElementById("load-users").addEventListener("click", function() {
  getUsers();
});

// This POSTs new user to the Express API
const apiForm = document.getElementById("api-user-form");

apiForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("api-name").value;
    const email = document.getElementById("api-email").value;
    const message = document.getElementById("post-message");

    message.textContent = "Adding user...";
    message.style.color = "orange";

    try {
        const response = await fetch("/api/items", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not add user.");
        }

        message.textContent = "User added!";
        message.style.color = "green";

        apiForm.reset();

        getUsers();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});

// Dashboard GREETING
async function getGreeting() {
    try {
        const response = await fetch("/api/greet");

        if (!response.ok) {
            throw new Error("Could not load greeting.");
        }

        const data = await response.json();

        document.getElementById("greeting").textContent =
            data.message;

    } catch (error) {
        document.getElementById("greeting").textContent =
            "Welcome to the Dashboard";
    }
}

getGreeting();
