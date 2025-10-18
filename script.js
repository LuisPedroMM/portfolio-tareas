// JavaScript for interactive task portfolio

document.addEventListener('DOMContentLoaded', function() {
    const tasks = document.querySelectorAll('.task');

    tasks.forEach(task => {
        task.addEventListener('click', function() {
            // Toggle active class
            this.classList.toggle('active');

            // Close other tasks if needed (optional: comment out if you want multiple open)
            tasks.forEach(otherTask => {
                if (otherTask !== this) {
                    otherTask.classList.remove('active');
                }
            });
        });
    });

    // Add some visual feedback on hover
    tasks.forEach(task => {
        task.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });

        task.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Smooth scroll to top when a task is clicked (optional)
    tasks.forEach(task => {
        task.addEventListener('click', function() {
            if (this.classList.contains('active')) {
                this.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});