/* =========================================
   CONTACT FORM VALIDATION
========================================= */


const contactForm =
    document.getElementById("contactForm");


const successMessage =
    document.getElementById("successMessage");


contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // Get input values

        const name =
            document
                .getElementById("name")
                .value
                .trim();


        const email =
            document
                .getElementById("email")
                .value
                .trim();


        const subject =
            document
                .getElementById("subject")
                .value
                .trim();


        const message =
            document
                .getElementById("message")
                .value
                .trim();



        // Error elements

        const nameError =
            document.getElementById(
                "nameError"
            );


        const emailError =
            document.getElementById(
                "emailError"
            );


        const subjectError =
            document.getElementById(
                "subjectError"
            );


        const messageError =
            document.getElementById(
                "messageError"
            );



        // Clear previous errors

        nameError.textContent = "";

        emailError.textContent = "";

        subjectError.textContent = "";

        messageError.textContent = "";

        successMessage.style.display = "none";



        let isValid = true;



        /* -----------------------------
           NAME VALIDATION
        ----------------------------- */

        if (name === "") {

            nameError.textContent =
                "Please enter your name.";

            isValid = false;

        }
        else if (name.length < 3) {

            nameError.textContent =
                "Name must contain at least 3 characters.";

            isValid = false;

        }



        /* -----------------------------
           EMAIL VALIDATION
        ----------------------------- */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (email === "") {

            emailError.textContent =
                "Please enter your email.";

            isValid = false;

        }
        else if (
            !emailPattern.test(email)
        ) {

            emailError.textContent =
                "Please enter a valid email.";

            isValid = false;

        }



        /* -----------------------------
           SUBJECT VALIDATION
        ----------------------------- */

        if (subject === "") {

            subjectError.textContent =
                "Please enter a subject.";

            isValid = false;

        }



        /* -----------------------------
           MESSAGE VALIDATION
        ----------------------------- */

        if (message === "") {

            messageError.textContent =
                "Please enter your message.";

            isValid = false;

        }
        else if (message.length < 10) {

            messageError.textContent =
                "Message must contain at least 10 characters.";

            isValid = false;

        }



        /* -----------------------------
           SUCCESS
        ----------------------------- */

        if (isValid) {

            successMessage.style.display =
                "block";


            successMessage.textContent =
                "✓ Message submitted successfully!";


            contactForm.reset();

        }

    }
);





/* =========================================
   DYNAMIC TO-DO LIST
========================================= */


const taskInput =
    document.getElementById(
        "taskInput"
    );


const addTaskBtn =
    document.getElementById(
        "addTaskBtn"
    );


const taskList =
    document.getElementById(
        "taskList"
    );


const taskCount =
    document.getElementById(
        "taskCount"
    );


const clearCompleted =
    document.getElementById(
        "clearCompleted"
    );



/*
    Array used to store tasks.
*/

let tasks = [];



/* =========================================
   ADD TASK
========================================= */

function addTask() {

    const taskText =
        taskInput.value.trim();


    // Prevent empty tasks

    if (taskText === "") {

        alert(
            "Please enter a task first."
        );

        taskInput.focus();

        return;

    }


    // Create task object

    const task = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    // Add task to array

    tasks.push(task);


    // Clear input

    taskInput.value = "";


    // Update UI

    renderTasks();


    taskInput.focus();

}



/* =========================================
   DISPLAY TASKS
========================================= */

function renderTasks() {

    // Clear old list

    taskList.innerHTML = "";


    // Loop through tasks

    tasks.forEach(function (task) {


        // Create list item

        const li =
            document.createElement(
                "li"
            );


        // Create task text

        const taskText =
            document.createElement(
                "span"
            );


        taskText.className =
            "task-content";


        taskText.textContent =
            task.text;



        // Completed state

        if (task.completed) {

            taskText.classList.add(
                "completed"
            );

        }



        /* -----------------------------
           COMPLETE TASK
        ----------------------------- */

        taskText.addEventListener(
            "click",
            function () {

                toggleTask(task.id);

            }
        );



        /* -----------------------------
           DELETE BUTTON
        ----------------------------- */

        const deleteButton =
            document.createElement(
                "button"
            );


        deleteButton.className =
            "delete-task";


        deleteButton.innerHTML =
            "🗑";



        deleteButton.setAttribute(
            "aria-label",
            "Delete task"
        );



        deleteButton.addEventListener(
            "click",
            function () {

                deleteTask(task.id);

            }
        );



        // Add elements to li

        li.appendChild(taskText);

        li.appendChild(deleteButton);


        // Add li to ul

        taskList.appendChild(li);

    });


    updateTaskCount();

}



/* =========================================
   COMPLETE / UNCOMPLETE TASK
========================================= */

function toggleTask(id) {

    tasks =
        tasks.map(function (task) {

            if (task.id === id) {

                task.completed =
                    !task.completed;

            }

            return task;

        });


    renderTasks();

}



/* =========================================
   DELETE TASK
========================================= */

function deleteTask(id) {

    tasks =
        tasks.filter(function (task) {

            return task.id !== id;

        });


    renderTasks();

}



/* =========================================
   UPDATE TASK COUNT
========================================= */

function updateTaskCount() {

    const totalTasks =
        tasks.length;


    const completedTasks =
        tasks.filter(
            function (task) {

                return task.completed;

            }
        ).length;


    taskCount.textContent =
        `${totalTasks} task${totalTasks !== 1 ? "s" : ""} • ${completedTasks} completed`;

}



/* =========================================
   CLEAR COMPLETED TASKS
========================================= */

clearCompleted.addEventListener(
    "click",
    function () {

        tasks =
            tasks.filter(
                function (task) {

                    return !task.completed;

                }
            );


        renderTasks();

    }
);



/* =========================================
   BUTTON EVENT
========================================= */

addTaskBtn.addEventListener(
    "click",
    addTask
);



/* =========================================
   ENTER KEY SUPPORT
========================================= */

taskInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            addTask();

        }

    }
);



/* =========================================
   SAMPLE TASKS
========================================= */

tasks = [

    {
        id: 1,
        text: "Learn HTML Forms",
        completed: true
    },

    {
        id: 2,
        text: "Practice CSS Grid",
        completed: false
    },

    {
        id: 3,
        text: "Learn JavaScript DOM",
        completed: false
    }

];


renderTasks();