const express = require('express');
const path = require('path');

const app = express();
// Render sets the PORT environment variable.
const port = process.env.PORT || 3000;

// Set the view engine to ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Route for the home page
app.get('/', (req, res) => {
  res.render('index');
});

// Route for the Truecaller callback
app.get('/callback', (req, res) => {
  console.log('Truecaller callback received:', req.query);
  res.send('Callback received! Check the server console for details. You can close this page.');
});

// Dummy routes for privacy and terms pages as required by the SDK
app.get('/privacy', (req, res) => {
    res.send('<h1>Privacy Policy</h1><p>This is a placeholder privacy policy page.</p>');
});

app.get('/terms', (req, res) => {
    res.send('<h1>Terms of Service</h1><p>This is a placeholder terms of service page.</p>');
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
