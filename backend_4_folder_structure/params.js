import express from 'express';
import db from './src/config/db.js'

const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hey, there you are now at home")
})


// app.get("/showParamsdata/:id", (req, res) => {
//     const id = req.params.id;  
//     res.send(`You sent param: ${id}`);
// });

// app.get("/showParamsdata", (req, res) => {
//     const { id } = req.query;  
//     res.send(`You sent id=${id}`);
// });

app.post("/user", (req, res) => {
  res.send(`Name: ${req.body.name}, Age: ${req.body.age}`);
});


app.get("/secure", (req, res) => {
  const token = req.headers["authorization"];
  res.send(`Your token is ${token}`);
});


// import cookieParser from "cookie-parser";
// app.use(cookieParser());

// app.get("/showCookies", (req, res) => {
//   res.send(req.cookies);
// });


// import multer from "multer";
// const upload = multer({ dest: "uploads/" });

// app.post("/upload", upload.single("file"), (req, res) => {
//   res.send(`File uploaded: ${req.file.originalname}`);
// });




// db();

app.listen(3000,()=>{
    console.log("Server is running on 3000")
})