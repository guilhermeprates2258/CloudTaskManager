// Import Firebase database
import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc,
    serverTimestamp,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


// Reference to Firestore collection
const tasksCollection = collection(db, "tasks");


// HTML elements
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const submitButton = document.getElementById("submitButton");


// Store tasks locally for editing
let tasks = [];

let editingTaskId = null;

// ===============================
// CREATE TASK
// ===============================
// Handles form submission.
// Creates a new task in Firestore or updates an existing task.

taskForm.addEventListener("submit", async (event) => {

    event.preventDefault();


    const title = document.getElementById("title").value.trim();

    const description = document.getElementById("description").value.trim();

    const priority = document.getElementById("priority").value;



    if(title === ""){

        alert("Please enter a task title.");

        return;

    }


    try{

        if(editingTaskId){   

            await updateDoc(
                doc(db,"tasks",editingTaskId),
                {
                    title:title,
                    description:description,
                    priority:priority
                }
            );


            editingTaskId = null;

            submitButton.textContent="Add Task";

            taskForm.reset();

            loadTasks();

            return;

        }

        await addDoc(tasksCollection, {

            title: title,

            description: description,

            priority: priority,

            completed:false,

            createdAt:serverTimestamp()

        });


        taskForm.reset();


        loadTasks();


    }

    catch(error){

        console.error("Error adding task:", error);

        alert("Could not add task.");

    }


});




// ===============================
// READ TASKS
// ===============================
// Retrieves all tasks from the Firestore database
// and loads them into the application interface.

async function loadTasks(){


    taskList.innerHTML = "";


    tasks = [];


    try{


        const querySnapshot = await getDocs(tasksCollection);



        querySnapshot.forEach((document)=>{


            tasks.push({

                id:document.id,

                ...document.data()

            });


        });



        displayTasks();


    }


    catch(error){

        console.error("Error loading tasks:",error);

    }


}




// ===============================
// DISPLAY TASKS
// ===============================
// Generates the HTML elements used to display
// all tasks retrieved from Firestore.

function displayTasks(){


    taskList.innerHTML="";


    taskCount.textContent = `${tasks.length} Tasks`;



    if(tasks.length === 0){


        taskList.innerHTML = `

        <div class="empty">

        No tasks yet.

        </div>

        `;


        return;

    }



    tasks.forEach((task)=>{


        const taskElement = document.createElement("div");


        taskElement.classList.add("task");



        taskElement.innerHTML = `


        <h3>${task.title}</h3>


        <p>${task.description || "No description"}</p>


        <span class="priority ${task.priority.toLowerCase()}">

        ${task.priority}

        </span>



        <p>

        Status:

        ${task.completed ? "Completed ✅":"Pending ⏳"}

        </p>

        <button class="edit"

        onclick="editTask('${task.id}')">

        Edit

        </button>

        <div class="actions">


        <button class="complete"

        onclick="completeTask('${task.id}', ${task.completed})">

        Complete

        </button>



        <button class="delete"

        onclick="removeTask('${task.id}')">

        Delete

        </button>


        </div>



        `;



        taskList.appendChild(taskElement);



    });


}




// ===============================
// DELETE TASK
// ===============================
// Deletes a task document from Firestore
// using the unique document ID.

window.removeTask = async function(id){


    try{


        await deleteDoc(doc(db,"tasks",id));


        loadTasks();


    }


    catch(error){

        console.error(error);

    }


};





// ===============================
// UPDATE TASK STATUS
// ===============================
// Updates the completion status of a task
// between completed and pending.

window.completeTask = async function(id,status){


    try{


        const taskReference = doc(db,"tasks",id);



        await updateDoc(taskReference,{

            completed: !status

        });



        loadTasks();



    }


    catch(error){

        console.error(error);

    }


};

// Loads task information into the form
// allowing the user to edit existing data.

window.editTask = function(id){


    const task = tasks.find(
        item => item.id === id
    );


    document.getElementById("title").value =
    task.title;


    document.getElementById("description").value =
    task.description;


    document.getElementById("priority").value =
    task.priority;


    editingTaskId=id;


    submitButton.textContent="Update Task";


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


};
// Load data when application starts

loadTasks();