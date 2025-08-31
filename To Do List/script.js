// Select form and task container
const form = document.querySelector('form');
const pendingTasksContainer = document.getElementById('pendingTasks');
const completedTasksContainer = document.getElementById('completedTasks');

// Function to fetch tasks from Local Storage
function getTasksFromStorage() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    return tasks;
}

// Function to save tasks to Local Storage
function saveTasksToStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to render tasks
function renderTasks() {
    const tasks = getTasksFromStorage();
    pendingTasksContainer.innerHTML = '';
    completedTasksContainer.innerHTML = '';

    tasks.forEach(task => {
        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task");
        taskDiv.textContent = `${task.task} - Due: ${task.date}`;
        
        const doneButton = document.createElement("button");
        doneButton.textContent = "Done";
        doneButton.onclick = () => markTaskAsDone(task.id);
        
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteTask(task.id);
        
        taskDiv.append(doneButton, deleteButton);

        if (task.completed) {
            completedTasksContainer.appendChild(taskDiv);
            taskDiv.style.textDecoration = "line-through";
        } else {
            pendingTasksContainer.appendChild(taskDiv);
        }
        taskDiv.style.marginTop = "10px";
        taskDiv.style.padding = "10px";
        taskDiv.style.borderRadius = "10px";
        taskDiv.style.backgroundColor = "#c8e0f8";
        taskDiv.style.boxShadow = "0 16px 26px rgba(12, 13, 68, 0.1)";

        doneButton.textContent = "Done";
        doneButton.style.padding = "6px";
        doneButton.style.borderRadius = "10px";
        doneButton.style.backgroundColor = "rgb(13, 13, 65)";
        doneButton.style.color = "white";
        doneButton.style.margin = "10px";

        deleteButton.textContent = "Delete";
        deleteButton.style.padding = "6px";
        deleteButton.style.borderRadius = "10px";
        deleteButton.style.backgroundColor = "rgb(13, 13, 65)";
        deleteButton.style.color = "white";
        deleteButton.style.margin = "10px";
    });
}

// Add new task
form.addEventListener('submit', function(event) {
    event.preventDefault();

    const taskInput = document.getElementById('task');
    const dateInput = document.getElementById('date');

    if (taskInput.value && dateInput.value) {
        const tasks = getTasksFromStorage();
        const newTask = {
            id: Date.now(), // Unique ID
            task: taskInput.value,
            date: dateInput.value,
            completed: false
        };
        tasks.push(newTask);

        saveTasksToStorage(tasks);
        renderTasks();

        taskInput.value = ''; // Clear inputs
        dateInput.value = '';
    }
});

// Mark task as completed
function markTaskAsDone(taskId) {
    const tasks = getTasksFromStorage();
    const task = tasks.find(t => t.id === taskId);
    
    if (task) {
        task.completed = true;
        saveTasksToStorage(tasks);
        renderTasks();
    }
}

// Delete task
function deleteTask(taskId) {
    let tasks = getTasksFromStorage();
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasksToStorage(tasks);
    renderTasks();
}

// Initial rendering of tasks
renderTasks();



// const form = document.querySelector('form'); 
// form.addEventListener('submit', function(event) {
//     event.preventDefault();
//     let task = document.getElementById('task').value;
//     let date = document.getElementById('date').value;

//     // Combine task and date
//     let tasktext = `${task} - dueDate(${date}) `;

//     let newtask = document.createElement("div");
//     newtask.textContent = tasktext;
//     newtask.style.marginTop = "10px";
//     newtask.style.padding = "10px";
//     newtask.style.borderRadius = "10px";
//     newtask.style.backgroundColor = "#c8e0f8";
//     newtask.style.boxShadow = "0 16px 26px rgba(12, 13, 68, 0.1)";

//     //Create the Done Button
//     let doneButton = document.createElement("button")
//     doneButton.textContent = "Done";
//     doneButton.style.padding = "6px";
//     doneButton.style.borderRadius = "10px";
//     doneButton.style.backgroundColor = "rgb(13, 13, 65)";
//     doneButton.style.color = "white";
//     doneButton.style.margin = "10px";

//     //Create the Done Button
//     let deleteButton = document.createElement("button")
//     deleteButton.textContent = "Delete";
//     deleteButton.style.padding = "6px";
//     deleteButton.style.borderRadius = "10px";
//     deleteButton.style.backgroundColor = "rgb(13, 13, 65)";
//     deleteButton.style.color = "white";
//     deleteButton.style.margin = "10px";

//     let pendingcontainer = document.querySelector(".sectionmain .section1:nth-child(1) #pendingTasks");
//     pendingcontainer.appendChild(newtask);
//     newtask.appendChild(doneButton);
//     newtask.appendChild(deleteButton);
//     pendingcontainer.style.display = "block";

//     document.getElementById('task').value = "";
//     document.getElementById('date').value = "";

//     doneButton.addEventListener('click',function(){
//         let completedContainer = document.querySelector(".sectionmain .section1:nth-child(2) #completedTasks");
//         completedContainer.appendChild(newtask);
//         newtask.style.textDecoration = "line-through";
//     });

//     deleteButton.addEventListener('click',function(){
//         newtask.remove();
//     });
// });



