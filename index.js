const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
const port = process.env.PORT || 3002;

// load jokes
const jokesPath = path.join(__dirname, 'jokes.json');
const jokes = JSON.parse(fs.readFileSync(jokesPath, 'utf8'));

// GET
let lastIndex = -1; // store the index of the last joke

app.get('/', (req, res) => {
    let randomIndex;

    // keep picking a new random index until it’s different from lastIndex
    do {
        randomIndex = Math.floor(Math.random() * jokes.length);
    } while (randomIndex === lastIndex && jokes.length > 1);

    const randomJoke = jokes[randomIndex];
    lastIndex = randomIndex; // update lastIndex

    console.log(randomJoke);

    // return as JSON
    res.json({
        joke: randomJoke
    });
});

// server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});


