const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Set the view engine to ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Route for the home page
app.get('/', (req, res) => {
  res.render('index');
});

// Route for the Truecaller callback
app.get('/callback', (req, res) => {
  // In a real application, you would receive and process the access token here.
  // For this test, we will just log the query parameters.
  console.log('Truecaller callback received:', req.query);
  res.send('Callback received! Check the server console for details. You can close this page.');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
