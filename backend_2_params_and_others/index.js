import express from "express";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

// function generateToken(data)
// {
//    const token = jwt.sign({data:data},"pritamKey",{expiresIn:"1d"})
//    console.log(token)
//    return token;
// }
//  generateToken("pritam kumar sharma");

function checkToken() {
//   const value = jwt.verify(
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjoicHJpdGFtIGt1bWFyIHNoYXJtYSIsImlhdCI6MTc1OTAzODU0MiwiZXhwIjoxNzU5MTI0OTQyfQ.6Tiwo3nB-8Fs1QhFA45b_Op8nQTmnXTPBqX7MdsgqJQ",
//     "pritamKey"
//   );
  const value2 = jwt.decode(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjoicHJpdGFtIGt1bWFyIHNoYXJtYSIsImlhdCI6MTc1OTAzODU0MiwiZXhwIjoxNzU5MTI0OTQyfQ.6Tiwo3nB-8Fs1QhFA45b_Op8nQTmnXTPBqX7MdsgqJQ"
  );
//   console.log(value);
  console.log(value2);
}

checkToken();

app.get("/token", (req, res) => {
  generateToken();
  res.send("Hey, there you are now at home");
});

app.listen(3000, () => {
  console.log("Server is running on 3000");
});
