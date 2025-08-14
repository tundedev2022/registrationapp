require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const { logger } = require("./middleware/logEvents");
const errorHandler = require("./middleware/errorHandler");
const verifyJWT = require("./middleware/verifyJWT");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const corsOptions = require("./config/corsOptions");
const credentials = require("./middleware/credential");
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/dbConn");
const PORT = process.env.PORT || 4000;

//Connect to MongoDB
connectDB();



app.use(cors(corsOptions));

//  Custom logger
app.use(logger);

//Handle options credentials check - before CORS!
//and fetch credentials requirement
// app.use(credentials);

//  Must be declared BEFORE routes
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//middleware for cookies
app.use(cookieParser());

// Routes
app.use('/', require('./routes/root'));
app.use('/register', require('./routes/register'));

app.use('/auth', require('./routes/auth'));
app.use('/refresh', require('./routes/refresh'));
app.use('/logout', require('./routes/logout'));

// app.use(verifyJWT);

app.use('/employees',verifyJWT, require('./routes/api/employees'));
app.use('/users',verifyJWT, require('./routes/api/users'));

// ✅ Serve static files
app.use('/', express.static(path.join(__dirname, '/public')));


// 404 handler
app.all('', (req, res) => {
  res.status(404);
  if (req.accepts('html')) {
    res.sendFile(path.join(__dirname, 'views', '404.html'));
  } else if (req.accepts('json')) {
    res.json({ error: "404 Not Found" });
  } else {
    res.type('text').send("404 Not Found");
  }
});


//  Error handler
app.use(errorHandler);
mongoose.connection.once("open",() =>{
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})

