// script.js - BookNook Interactive Functionality
// Fixed version with working Add to Cart and Categories

// =============================================
// 1. DATA - All books available in the store
// =============================================
const books = [
    {
        id: 1,
        title: "To Kill a Mockingbird",
        author: "Harper Lee", 
        price: 299,
        condition: "Good",
        category: "fiction",
        image: "📖"
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        price: 249,
        condition: "Very Good", 
        category: "fiction",
        image: "📖"
    },
    {
        id: 3,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 199,
        condition: "Good",
        category: "fiction",
        image: "📖"
    },
    {
        id: 4,
        title: "A Brief History of Time",
        author: "Stephen Hawking", 
        price: 399,
        condition: "Excellent",
        category: "science",
        image: "📖"
    },
    {
        id: 5,
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        price: 349,
        condition: "Very Good",
        category: "history", 
        image: "📖"
    },
    {
        id: 6,
        title: "The Diary of a Young Girl",
        author: "Anne Frank",
        price: 279,
        condition: "Good",
        category: "biography",
        image: "📖"
    }
];

// =============================================
// 2. CART SYSTEM - Shopping cart functionality
// =============================================
let cart = []; // Array to store cart items
let cartCount = 0; // Counter for cart items

// =============================================
// 3. DOM ELEMENTS - Get all HTML elements we need
// =============================================
const cartButton = document.querySelector('.cart-btn');
const searchButton = document.querySelector('.search-box button');
const searchInput = document.querySelector('.search-box input');
const contactForm = document.querySelector('#contact form');
const booksGrid = document.querySelector('.books-grid');
const categoryCards = document.querySelectorAll('.category-card');

// Modal elements
const loginModal = document.getElementById('login-modal');
const cartModal = document.getElementById('cart-modal');
const closeModalButtons = document.querySelectorAll('.close-modal');

// =============================================
// 4. INITIALIZATION - Run when page loads
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('BookNook website loaded successfully! 🎉');
    
    // Initialize all features
    initializeWebsite();
});

function initializeWebsite() {
    // Display all books on page load
    displayBooks(books);
    
    // Setup all event listeners
    setupEventListeners();
    
    // Update cart display
    updateCartDisplay();
}

// =============================================
// 5. EVENT LISTENERS - Handle user interactions
// =============================================
function setupEventListeners() {
    // Search functionality
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Category filtering - FIXED: Using event delegation
    document.querySelector('.categories-grid').addEventListener('click', function(e) {
        if (e.target.closest('.category-card')) {
            const categoryCard = e.target.closest('.category-card');
            const category = categoryCard.querySelector('h3').textContent.toLowerCase();
            filterByCategory(category);
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#' && targetId !== '#cart' && targetId !== '#login') {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Modal functionality
    setupModalFunctionality();
    
    // Real-time search with debouncing
    searchInput.addEventListener('input', debouncedSearch);
}

// =============================================
// 6. BOOK DISPLAY SYSTEM - Show books on page
// =============================================
function displayBooks(booksToDisplay) {
    // Clear existing books
    booksGrid.innerHTML = '';
    
    // Show message if no books found
    if (booksToDisplay.length === 0) {
        booksGrid.innerHTML = '<div class="no-books">No books found matching your criteria.</div>';
        return;
    }
    
    // Create and display each book card
    booksToDisplay.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
}

function createBookCard(book) {
    const bookCard = document.createElement('div');
    bookCard.className = 'book-card';
    bookCard.innerHTML = `
        <div class="book-image">
            <div class="book-placeholder">${book.image}</div>
        </div>
        <div class="book-info">
            <h3>${book.title}</h3>
            <p class="author">by ${book.author}</p>
            <p class="price">₹${book.price}</p>
            <p class="condition">Condition: ${book.condition}</p>
            <button class="add-to-cart" data-id="${book.id}">Add to Cart</button>
        </div>
    `;
    
    // Add event listener to the Add to Cart button - FIXED
    const addToCartBtn = bookCard.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', function() {
        const bookId = parseInt(this.getAttribute('data-id'));
        addToCart(bookId);
    });
    
    return bookCard;
}

// =============================================
// 7. CART FUNCTIONALITY - Add to cart system - FIXED
// =============================================
function addToCart(bookId) {
    // Find the book in our data
    const book = books.find(b => b.id === bookId);
    
    if (book) {
        // Check if book is already in cart
        const existingItem = cart.find(item => item.id === bookId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...book,
                quantity: 1
            });
        }
        
        // Update cart count
        cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        
        // Update display
        updateCartDisplay();
        
        // Show success message
        showNotification(`"${book.title}" added to cart! 🛒`, 'success');
        
        // Add visual feedback to button
        const button = document.querySelector(`[data-id="${bookId}"]`);
        if (button) {
            button.textContent = 'Added!';
            button.style.background = '#27ae60';
            
            setTimeout(() => {
                button.textContent = 'Add to Cart';
                button.style.background = '';
            }, 2000);
        }
        
        console.log('Cart updated:', cart);
    }
}

function updateCartDisplay() {
    if (cartButton) {
        cartButton.textContent = `Cart (${cartCount})`;
        
        // Add animation when cart updates
        cartButton.style.transform = 'scale(1.1)';
        setTimeout(() => {
            cartButton.style.transform = 'scale(1)';
        }, 300);
    }
}

// =============================================
// 8. SEARCH FUNCTIONALITY - Book search system
// =============================================
function handleSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm === '') {
        showNotification('Please enter a book title, author, or genre', 'warning');
        return;
    }
    
    // Filter books based on search term
    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.category.toLowerCase().includes(searchTerm)
    );
    
    // Display filtered results
    displayBooks(filteredBooks);
    
    // Show results message
    if (filteredBooks.length > 0) {
        showNotification(`Found ${filteredBooks.length} books matching "${searchTerm}"`, 'success');
        
        // Scroll to books section
        document.getElementById('books').scrollIntoView({ 
            behavior: 'smooth' 
        });
    } else {
        showNotification(`No books found for "${searchTerm}"`, 'error');
        // Show all books again
        displayBooks(books);
    }
    
    // Clear search input
    searchInput.value = '';
}

// =============================================
// 9. CATEGORY FILTERING - Filter by genre - FIXED
// =============================================
function filterByCategory(category) {
    let filteredBooks = [];
    
    if (category === 'all') {
        filteredBooks = books;
    } else {
        filteredBooks = books.filter(book => 
            book.category.toLowerCase() === category.toLowerCase()
        );
    }
    
    // Display filtered books
    displayBooks(filteredBooks);
    
    // Show category message
    showNotification(`Showing ${category} books (${filteredBooks.length} found)`, 'info');
    
    // Scroll to books section
    document.getElementById('books').scrollIntoView({ 
        behavior: 'smooth' 
    });
    
    // Highlight active category
    categoryCards.forEach(card => {
        const cardCategory = card.querySelector('h3').textContent.toLowerCase();
        if (cardCategory === category) {
            card.style.background = '#3498db';
            card.style.color = 'white';
        } else {
            card.style.background = '';
            card.style.color = '';
        }
    });
}

// =============================================
// 10. CONTACT FORM - Form validation and handling
// =============================================
function handleContactForm(e) {
    e.preventDefault(); // Prevent form from actually submitting
    
    // Get form data
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Simple validation
    let isValid = true;
    
    // Check each field
    if (!name.trim()) {
        markFieldInvalid(contactForm.querySelector('input[type="text"]'));
        isValid = false;
    } else {
        markFieldValid(contactForm.querySelector('input[type="text"]'));
    }
    
    if (!email.trim() || !isValidEmail(email)) {
        markFieldInvalid(contactForm.querySelector('input[type="email"]'));
        isValid = false;
    } else {
        markFieldValid(contactForm.querySelector('input[type="email"]'));
    }
    
    if (!message.trim()) {
        markFieldInvalid(contactForm.querySelector('textarea'));
        isValid = false;
    } else {
        markFieldValid(contactForm.querySelector('textarea'));
    }
    
    if (isValid) {
        // Simulate form submission
        showNotification(`Thank you ${name}! Your message has been sent. We'll contact you soon. 📧`, 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset field styles
        resetFormFields();
        
        console.log('Form submitted:', { name, email, message });
    } else {
        showNotification('Please fill in all fields correctly', 'error');
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function markFieldInvalid(field) {
    field.style.borderColor = '#e74c3c';
    field.style.background = '#fdf2f2';
}

function markFieldValid(field) {
    field.style.borderColor = '#27ae60';
    field.style.background = '#f2fdf2';
}

function resetFormFields() {
    const fields = contactForm.querySelectorAll('input, textarea');
    fields.forEach(field => {
        field.style.borderColor = '#ddd';
        field.style.background = 'white';
    });
}

// =============================================
// 11. MODAL FUNCTIONALITY - Login & Cart
// =============================================
function setupModalFunctionality() {
    // Open Login Modal
    document.querySelector('.login-btn').addEventListener('click', function(e) {
        e.preventDefault();
        openModal(loginModal);
    });

    // Open Cart Modal
    document.querySelector('.cart-btn').addEventListener('click', function(e) {
        e.preventDefault();
        updateCartModal();
        openModal(cartModal);
    });

    // Close modals when clicking X
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            closeModals();
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            closeModals();
        }
        if (e.target === cartModal) {
            closeModals();
        }
    });

    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModals();
        }
    });

    // Login form submission
    document.querySelector('.login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        // Simple validation
        if (!email || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate login process
        showNotification('Login successful! Welcome back!', 'success');
        
        // Update login button text
        document.querySelector('.login-btn').textContent = 'My Account';
        
        // Close modal and reset form
        closeModals();
        this.reset();
    });
}

function openModal(modal) {
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModals() {
    if (loginModal) loginModal.style.display = 'none';
    if (cartModal) cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// =============================================
// 12. CART MODAL FUNCTIONALITY
// =============================================
function updateCartModal() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    if (!cartItemsContainer) return;
    
    // Clear existing items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        if (cartTotalAmount) cartTotalAmount.textContent = '0';
        if (checkoutBtn) {
            checkoutBtn.disabled = true;
            checkoutBtn.textContent = 'Proceed to Checkout';
        }
        return;
    }
    
    // Calculate total
    let total = 0;
    
    // Add each cart item
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p class="cart-item-price">₹${item.price} × ${item.quantity}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
                <button class="remove-item" data-id="${item.id}">Remove</button>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    // Update total
    if (cartTotalAmount) cartTotalAmount.textContent = total;
    
    // Enable checkout button
    if (checkoutBtn) {
        checkoutBtn.disabled = false;
    }
    
    // Add event listeners to quantity buttons
    addCartModalEventListeners();
}

function addCartModalEventListeners() {
    // Increase quantity
    document.querySelectorAll('.increase-btn').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            increaseQuantity(itemId);
        });
    });
    
    // Decrease quantity
    document.querySelectorAll('.decrease-btn').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            decreaseQuantity(itemId);
        });
    });
    
    // Remove item
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            removeFromCart(itemId);
        });
    });
    
    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length > 0) {
                showNotification('Proceeding to checkout! This would redirect to payment in a real app.', 'success');
            }
        });
    }
}

function increaseQuantity(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += 1;
        cartCount += 1;
        updateCartDisplay();
        updateCartModal();
        showNotification(`Increased quantity of "${item.title}"`, 'info');
    }
}

function decreaseQuantity(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
            cartCount -= 1;
            showNotification(`Decreased quantity of "${cart[itemIndex].title}"`, 'info');
        } else {
            removeFromCart(itemId);
            return;
        }
        updateCartDisplay();
        updateCartModal();
    }
}

function removeFromCart(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        const itemName = cart[itemIndex].title;
        cartCount -= cart[itemIndex].quantity;
        cart.splice(itemIndex, 1);
        updateCartDisplay();
        updateCartModal();
        showNotification(`"${itemName}" removed from cart`, 'info');
    }
}

// =============================================
// 13. NOTIFICATION SYSTEM - User feedback
// =============================================
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Set background color based on type
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    
    notification.innerHTML = `
        <span>${message}</span>
        <button class="close-notification">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    
    // Close button styles
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background 0.3s;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255,255,255,0.2)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'none';
    });
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close functionality
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// =============================================
// 14. UTILITY FUNCTIONS
// =============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Real-time search with debouncing
const debouncedSearch = debounce(function() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    if (searchTerm.length >= 2) {
        const filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm)
        );
        displayBooks(filteredBooks);
    } else if (searchTerm.length === 0) {
        displayBooks(books);
    }
}, 300);

// =============================================
// 15. ADDITIONAL CSS FOR INTERACTIVITY
// =============================================
const interactiveStyles = `
    /* Notification animations */
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    /* Modal Styles */
    .modal {
        display: none;
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.5);
        animation: fadeIn 0.3s;
    }

    .modal-content {
        background-color: white;
        margin: 5% auto;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        width: 90%;
        max-width: 400px;
        position: relative;
        animation: slideDown 0.3s;
    }

    .close-modal {
        color: #aaa;
        float: right;
        font-size: 28px;
        font-weight: bold;
        cursor: pointer;
        position: absolute;
        right: 20px;
        top: 15px;
    }

    .close-modal:hover {
        color: #e74c3c;
    }

    .login-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-top: 1.5rem;
    }

    .login-form input {
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 5px;
        font-size: 1rem;
        outline: none;
        transition: border-color 0.3s;
    }

    .login-form input:focus {
        border-color: #3498db;
    }

    .login-form button {
        padding: 12px;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 5px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.3s;
        margin-top: 1rem;
    }

    .login-form button:hover {
        background: #2980b9;
    }

    .modal-footer {
        text-align: center;
        margin-top: 1.5rem;
        color: #666;
    }

    .modal-footer a {
        color: #3498db;
        text-decoration: none;
    }

    .modal-footer a:hover {
        text-decoration: underline;
    }

    /* Cart Modal Styles */
    .cart-items {
        max-height: 300px;
        overflow-y: auto;
        margin: 1.5rem 0;
        border: 1px solid #eee;
        border-radius: 5px;
        padding: 1rem;
    }

    .empty-cart {
        text-align: center;
        color: #7f8c8d;
        font-style: italic;
    }

    .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0;
        border-bottom: 1px solid #eee;
    }

    .cart-item:last-child {
        border-bottom: none;
    }

    .cart-item-info h4 {
        margin: 0;
        color: #2c3e50;
        font-size: 1rem;
    }

    .cart-item-price {
        color: #27ae60;
        font-weight: bold;
    }

    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .quantity-btn {
        background: #34495e;
        color: white;
        border: none;
        width: 25px;
        height: 25px;
        border-radius: 50%;
        cursor: pointer;
        font-weight: bold;
    }

    .remove-item {
        background: #e74c3c;
        color: white;
        border: none;
        padding: 0.3rem 0.8rem;
        border-radius: 3px;
        cursor: pointer;
        font-size: 0.8rem;
    }

    .cart-total {
        text-align: right;
        font-size: 1.2rem;
        margin: 1.5rem 0;
        padding-top: 1rem;
        border-top: 2px solid #eee;
    }

    .checkout-btn {
        width: 100%;
        padding: 15px;
        background: #27ae60;
        color: white;
        border: none;
        border-radius: 5px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.3s;
        font-size: 1.1rem;
    }

    .checkout-btn:hover {
        background: #219652;
    }

    .checkout-btn:disabled {
        background: #95a5a6;
        cursor: not-allowed;
    }

    /* Modal Animations */
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes slideDown {
        from {
            transform: translateY(-50px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    /* Enhanced hover effects */
    .add-to-cart {
        transition: all 0.3s ease;
    }

    .add-to-cart:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
    }

    .category-card {
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .category-card:hover {
        transform: translateY(-5px);
    }

    .book-card {
        transition: all 0.3s ease;
    }

    /* No books message */
    .no-books {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
        color: #7f8c8d;
        font-size: 1.2rem;
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = interactiveStyles;
document.head.appendChild(styleSheet);

console.log('BookNook JavaScript loaded! All features are ready. 🚀');