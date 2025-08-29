const express = require("express");

const PORT = 3000;
// init app
const app = express();

// set the view engine to ejs
app.set("view engine", "ejs");

// listen for requests
app.listen(PORT, () => {
    console.log('Server is listening on port ' + PORT);
})
