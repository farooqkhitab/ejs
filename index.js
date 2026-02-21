import express from "express"

const app = express();

const date = new Date();
const today = date.getDay();
let message;
if(today == 6){
  message = "Weekend let's enjoy.";
}else{
   message = "Weekday let's work.";
}

app.get("/", (req, res)=>{
  res.render("index.ejs", {
    day: message
  })
})

app.listen(3000, ()=>{
  console.log("Server is listening on port 3000");
})