const express = require('express');
const app = express(); 
const port = 5000

// Define a route for the root URL
// create a route that sends 'hello, world' as a responce when visiting the home page//

app.get('/', (req, res)=>{
    res.send('Hello, World');
});

// create a route that sends 'About Page' as a response when visiting the /about page//
app.get('/about', (req, res)=>{
    res.send('Welcome to About Page');
});

// create a route that sends 'Contact Page' as a response when visiting the /contact page//
app.get('/contact', (req, res)=>{
    res.send('Contact Page');
});



// Start the server and listen on the specified port
app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`);
});

