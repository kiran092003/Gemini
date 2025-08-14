const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require("path");

const app = express();

const staticPath = path.resolve(__dirname,"dist");
 
const Router = require("./routes/routes");
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/api/v1", Router);
app.use(express.static(staticPath));


const port = process.env.PORT || 4000;


if(process.env.NODE_ENV === "production"){
  app.get("*",(req,res)=>{
    
    const indexFile = path.join(__dirname,"dist","index.html");
    return res.sendFile(indexFile);
  })
}

const start = async () => {
  try {
    app.listen(port, () => console.log(`App listening at port ${port}...`));
  } catch (error) {
    console.log(error);
  }
};

start();
