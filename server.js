console.log("Server starting...");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://tourismUser:tourism123@cluster0.hxjxyqt.mongodb.net/tourismDB?retryWrites=true&w=majority")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

const userSchema = new mongoose.Schema({
    email:String,
    password:String
});

const bookingSchema = new mongoose.Schema({
    email:String,
    destination:String
});

const User = mongoose.model("User",userSchema);
const Booking = mongoose.model("Booking",bookingSchema);

app.post("/register",async(req,res)=>{

    const user = new User(req.body);
    await user.save();

    res.send("User registered");

});

app.post("/login",async(req,res)=>{

    const user = await User.findOne({
        email:req.body.email,
        password:req.body.password
    });

    if(user)
        res.send("Login successful");
    else
        res.send("Invalid credentials");

});

app.post("/book",async(req,res)=>{

    const booking = new Booking(req.body);

    await booking.save();

    res.send("Booking successful");

});

app.get("/bookings",async(req,res)=>{

    const data = await Booking.find();

    res.json(data);

});

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});