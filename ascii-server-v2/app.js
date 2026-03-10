const express = require('express');
const app = express();
const port = 3000;

// Function to generate a random string
function generateRandomString(numbersOnly = false) {
    const chars = numbersOnly ? '0123456789' : 'abcdefghijklmnopqrstuvwxyz';
    const length = Math.max(1, Math.floor(Math.random() * chars.length)); // Ensure length is at least 1
    let response = '';
    for (let i = 0; i < length; i++) {
      response += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return response;
  }
  
// Route to return a random string
app.get('/', (req, res) => {
  const numbersOnly = req.query.numbersOnly === 'true'; // Read query parameter
  const randomString = generateRandomString(numbersOnly);
  res.send(randomString);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});