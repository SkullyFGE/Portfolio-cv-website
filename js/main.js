// main.js
console.log('main.js loaded'); // Log a message to the console when the script is loaded

// FADE IN ON LOAD

const pageBody = document.body; // Get the body element

window.addEventListener('load', function() { // Wait for the entire page to load
    pageBody.classList.remove('is_loading'); // Remove the 'is_loading' class to trigger the fade-in effect
    
    console.log('Page has fully loaded, fade-in effect applied.'); // Log a message to the console 
});

