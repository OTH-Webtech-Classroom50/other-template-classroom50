const express = require("express");
const handlebars = require("express-handlebars");
const dotenv = require("dotenv");

/* Reading global variables from config file */
dotenv.config();
const PORT = process.env.PORT;

const app = express();

//turn on serving static files (required for delivering css to client)
app.use(express.static("public"));

//configure template engine
app.engine('.hbs', handlebars.engine({extname: '.hbs'}));
app.set('view engine', '.hbs');
app.set('views', './views');

app.get('/', (req, res) => {
    res.send("Welcome to OTHer.");
});

app.listen(PORT, function() {
  console.log(`OTHer running and listening on port ${PORT}`);
});
