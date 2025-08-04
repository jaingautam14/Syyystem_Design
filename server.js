const express = require('express')
const app = express();
const port = 8080;
const cookieParser = require('cookie-parser')
app.use(cookieParser())

const path = require('path')
app.use(express.static('public'))
app.use(express.json())

app.get('/', (req,res) => {
    res.sendFile(path.join(__dirname,'public','index.html'))
})

//create
app.get("/createcookie", (req,res) => {
    res.cookie("username","kyadeusername",{
        maxAge: 24*60*60*1000, //24 hrs
    });
    res.json({
        message:"cookie created successfully",
        cookieCreated: {
            name: "username",
            value: "kyadeusername"
        }
    });
});

//read
app.get("/readcookie", (req,res) => {
    const username = req.cookies.username;
    if(username){
        res.json({
            message: "Cookie found",
            cookieValue: username,
            allCookies: req.cookies
        });
    }else{
        res.json({
            message: "No cookie found",
            allCookies: req.cookies
        });
    }
});
// update
app.get("/updatecookie", (req,res)=>{
    res.cookie("username", "nyausernamke");
    res.json({
        message:"Cookie updated",
        newValue: "nyausernamke",
        previousCookies: req.cookies,
        cookies : req.cookies
    })
})

//delete cookie
app.get("/deletecookie", (req,res)=>{
    res.clearCookie("username");
    res.json({
        message: "Cookie deleted",
        cookies: req.cookies
    })
})


// Additional API endpoints for better testing
app.get("/allcookies", (req, res) => {
    res.json({
        message: "All cookies retrieved",
        cookies: req.cookies,
        cookieCount: Object.keys(req.cookies).length
    });
});

// Create multiple cookies for testing
app.get("/createmultiple", (req, res) => {
    res.cookie("user_id", "12345");
    res.cookie("user_role", "admin");
    res.cookie("theme", "dark");
    res.json({
        message: "Multiple cookies created",
        cookiesCreated: ["user_id", "user_role", "theme"]
    });
});


app.listen(port,()=>{
    console.log(`Server running on ${port}`);
    console.log(`📋 Available endpoints:`);
    console.log(`   GET /                - Web interface`);
    console.log(`   GET /createcookie    - Create username cookie`);
    console.log(`   GET /readcookie      - Read username cookie`);
    console.log(`   GET /updatecookie    - Update username cookie`);
    console.log(`   GET /deletecookie    - Delete username cookie`);
    console.log(`   GET /allcookies      - View all cookies`);
    console.log(`   GET /createmultiple  - Create multiple test cookies`);
    console.log(`   GET /deleteall       - Delete all cookies`);
})