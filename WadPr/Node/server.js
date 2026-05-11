const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware for static files
app.use(express.static(path.join(__dirname, 'public')));

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// =============================
// 20 Main Viva Questions on Node.js Practical
// =============================

// 1. What is Node.js?
// Node.js is JavaScript runtime environment used to run JavaScript outside browser.

// 2. What is Express.js?
// Express.js is Node.js framework used to create web servers and APIs.

// 3. What is npm?
// npm is Node Package Manager used to install packages/modules.

// 4. What is package.json?
// package.json stores project details and dependencies.

// 5. What is node_modules folder?
// Contains installed Node.js packages.

// 6. What is Middleware?
// Middleware is function executed between request and response cycle.

// 7. What is express.static()?
// Used to serve static files like HTML, CSS, JS, and images.

// 8. Why use express.static()?
// To make static files accessible in browser.

// 9. What is require()?
// Used to import modules in Node.js.

// 10. What is __dirname?
// Returns current project directory path.

// 11. What is path.join()?
// Safely joins folder and file paths.

// 12. What is app.listen()?
// Starts server on specified port.

// 13. What is Port?
// Communication endpoint where server runs.

// 14. What is localhost?
// Represents local computer/server.

// 15. Difference between GET and POST?

// GET:
// Retrieves data

// POST:
// Sends data

// 16. What is nodemon?
// Automatically restarts server when files change.

// 17. Command to install Express
// npm install express

// 18. Command to run Node application
// node server.js

// 19. What is Static Website?
// Website with fixed content served directly to browser.

// 20. Difference between Node.js and JavaScript?

// JavaScript:
// Runs in browser

// Node.js:
// Runs outside browser/server-side