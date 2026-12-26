// Storing the tasks in an array
let tasks = [];

// Giving access to the HTML elements
let input = document.getElementById("task");
let button = document.querySelector("button");
let list = document.getElementById("tasks-list");

// When the user clicks
button.addEventListener("click", function() {

    let task = input.value;

    if (task !== "") {
        tasks.push(task);
    }
    // Clear the input value
    input.value = "";

    // Display the tasks
    showTasks();
    }
); 

// The display function
function showTasks() {

    list.innerHTML = "";

    let i = 0;

    while (i < tasks.length) {

        let li = document.createElement("li");

//When the user clicks a task, cross it out and turn it grey
// Clicking it again removes the line and turns it back to black

    li.addEventListener("click", function() {
    if (this.style.textDecoration === "line-through") {
        this.style.textDecoration = "none";
        this.style.color = "black";
    } else {
        this.style.textDecoration = "line-through";
        this.style.color = "grey";
    }
}
);
        li.textContent = tasks[i];

        list.appendChild(li);

        i++;

    }
}
