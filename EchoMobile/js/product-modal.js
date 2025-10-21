document.addEventListener('DOMContentLoaded', function() {

    // Get all the necessary elements
    const modal = document.getElementById('productModal');
    const closeBtn = document.querySelector('.close-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    // Get the elements inside the modal where we'll put the product info
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDescription = document.getElementById('modal-description');

    // Random descriptions to be used for the products
    const descriptions = [
        "Experience the next level of mobile technology with this stunning device, featuring a pro-grade camera system and an all-day battery life.",
        "Crafted from aerospace-grade materials, this phone combines durability with a lightweight design. Its vibrant display brings everything to life.",
        "Unleash your creativity with powerful performance for gaming, streaming, and photography. The intuitive OS makes it a joy to use every day.",
        "This model offers a perfect balance of performance and value, packed with essential features in a sleek, compact design that feels great in your hand.",
        "Capture breathtaking photos and cinematic 4K video. With advanced processing, every task is faster and more fluid than ever before."
    ];

    // Add a click event to each product card
    productCards.forEach(card => {
        card.addEventListener('click', () => {
            // Get the data from the card's data-* attributes
            const name = card.dataset.name;
            const price = card.dataset.price;
            const imgSrc = card.dataset.img;
            
            // Pick a random description from our array
            const randomDescription = descriptions[Math.floor(Math.random() * descriptions.length)];

            // Populate the modal with the product's data
            modalImg.src = imgSrc;
            modalTitle.textContent = name;
            modalPrice.textContent = price;
            modalDescription.textContent = randomDescription;
            
            // Show the modal
            modal.classList.add('show');
        });
    });

    // Function to close the modal
    const closeModal = () => {
        modal.classList.remove('show');
    };

    // Close the modal when the 'x' is clicked
    closeBtn.addEventListener('click', closeModal);

    // Close the modal when the user clicks on the dark overlay
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

});