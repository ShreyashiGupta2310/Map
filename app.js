const express= require("express");
const app=express();

const path= require("path")

const http =require("http");
const socketio = require("socket.io");


const server=http.createServer(app);
const io = socketio(server);


app.use(express.static('public'));

app.set("view engine","ejs");
app.set(express.static(path.join(__dirname,"public")));

io.on("connection",function(socket)
{
    socket.on("send-location", function(data)
    {
        io.emit("recive-location",{id:socket.id , ...data})
    })
    console.log("connected");
})

app.get("/",(req,res)=>{
res.render("index")
});

server.listen(4000);
