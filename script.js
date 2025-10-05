document.addEventListener("DOMContentLoaded", function() {

    // Get all the navigation cards from the sidebar
    const navCards = document.querySelectorAll('.nav-card');
    
    // Get all the detailed portfolio cards from the content area
    const portfolioCards = document.querySelectorAll('.content-area .portfolio-card');

    // If there are no nav cards, don't run the script
    if (navCards.length === 0) {
        return;
    }

    // Add a click event listener to each navigation card
    navCards.forEach(navCard => {
        navCard.addEventListener('click', function() {
            
            // --- 1. Update the sidebar ---
            // Remove the 'active' class from all nav cards
            navCards.forEach(card => card.classList.remove('active'));
            // Add the 'active' class to the one that was just clicked
            this.classList.add('active');

            // --- 2. Update the main content area ---
            // Get the target ID from the data-target attribute (e.g., "card-gabriel")
            const targetId = this.getAttribute('data-target');
            
            // Hide all portfolio cards
            portfolioCards.forEach(card => {
                card.classList.remove('visible');
            });
            
            // Find the specific portfolio card that matches the target ID
            const activePortfolioCard = document.getElementById(targetId);
            
            // If it exists, make it visible
            if (activePortfolioCard) {
                activePortfolioCard.classList.add('visible');
            }
        });
    });

});