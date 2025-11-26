document.addEventListener('DOMContentLoaded', () => {
    // 1. Select all the elements we need
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // 2. Add an event listener to each filter button
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Get the category from the button's data attribute
            const category = button.getAttribute('data-category');

            // --- Update Active Button Style ---
            // Remove 'filter-btn-active' from all buttons and add 'filter-btn-default'
            filterButtons.forEach(btn => {
                btn.classList.remove('filter-btn-active');
                btn.classList.add('filter-btn-default');
            });

            // Add 'filter-btn-active' to the clicked button
            button.classList.remove('filter-btn-default');
            button.classList.add('filter-btn-active');


            // --- Filter Gallery Items ---
            galleryItems.forEach(item => {
                // Get the category of the gallery item
                const itemCategory = item.getAttribute('data-category');

                // Logic:
                // If the selected category is 'all' OR
                // If the item's category matches the selected category
                if (category === 'all' || itemCategory === category) {
                    item.style.display = 'block'; // Show the item
                } else {
                    item.style.display = 'none'; // Hide the item
                }
            });
        });
    });

    // --- Dynamic Greeting Message Logic (Bonus) ---
    const greetingMessage = document.getElementById('greeting-message');
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 18) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }
    
    if (greetingMessage) {
        greetingMessage.textContent = greeting;
    }

    // --- Dynamic Current Year in Footer (Bonus) ---
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});