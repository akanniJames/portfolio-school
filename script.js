// Wait for the HTML document to fully load before running scripts
document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       1. Academic Planner Logic (Runs only on pages with the planner)
       ========================================================================== */
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    // Only run this logic if the planner elements actually exist on the page
    if (taskInput && addBtn && taskList) {
        
        // Add task on button click
        addBtn.addEventListener('click', addTask);
        
        // Add task on pressing 'Enter' key
        taskInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') addTask();
        });

        function addTask() {
            const taskText = taskInput.value.trim();
            if (taskText === '') return;

            const li = document.createElement('li');
            li.innerHTML = `
                <span class="task-text">${taskText}</span>
                <div class="task-actions">
                    <button class="complete-btn">Complete</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;
            taskList.appendChild(li);
            taskInput.value = '';

            // Mark task as completed
            li.querySelector('.complete-btn').addEventListener('click', function() {
                li.classList.toggle('completed');
            });

            // Delete task
            li.querySelector('.delete-btn').addEventListener('click', function() {
                li.remove();
            });
        }
    }

    /* ==========================================================================
       2. Contact Form Logic (Runs only on pages with the contact form)
       ========================================================================== */
    const contactForm = document.querySelector('.contact-form');

    // Only run this logic if the contact form is present on the page
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Prevent the default browser reload behavior
            event.preventDefault();

            // Automatically gather all the form input data
            const formData = new FormData(contactForm);
            
            // Convert the form data into a clean JavaScript object
            const formEntries = Object.fromEntries(formData.entries());

            // Log submission data to console
            console.log("Form Submitted Successfully!", formEntries);

            // Personalized thank you alert using the user's name
            alert(`Thank you, ${formEntries.name}! Your message regarding "${formEntries.subject}" has been sent successfully.`);

            // Redirect the user to your customized thank you page after they click 'OK' on the alert
            window.location.href = "thankyou.html";

            // Clear the form fields
            contactForm.reset();
        });
    }
});