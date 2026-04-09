const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const {v4 : uuidv4} = require('uuid');
const methodOverride = require('method-override');

app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride('_method')); // _method -> we will store the method which we want to achieve in this variable

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname, "/views"));

app.get("/" , (req , res) => {     //To check if route working well
    res.send("Server working well");
})

app.listen(port , (req , res) => {
    console.log(`Server is running at ${port}`);
})
//-----------------------------------------------------------------------------
//---------------Initialising Homepage with dummy data--------------------------
let blogs = [
    {
        id : uuidv4(),
        username : "Radha",
        content : "I went to visit Jagatnath Temple at Puri. Lovely experience there !!!"
    },
    {
        id : uuidv4(),
        username : "Sumit",
        content : "It was my Day 1 at Amazon as an SDE. It felt like a dream come true !!!"
    }
]
//Show all blogs
app.get("/blogs" , (req , res) => {
    res.render("index.ejs" , { blogs });
})
//----------------------Create a blog-------------------------------------------------------
//Create a blog
app.get("/blogs/new" , (req , res) => {
    res.render("new.ejs");
})
app.post("/blogs" , (req , res) => {
    let id = uuidv4();
    let {username , content} = req.body;
    blogs.push({id , username , content});
    res.redirect("/blogs");
})
//----------------------Show a blog ------------------------------------------------------
//Show a particular blog
app.get("/blogs/:id" , (req , res) => {
    let { id } = req.params;
    let blog = blogs.find((b) => id === b.id);
    res.render("show.ejs" , { blog });
})
//------------------------Edit a blog---------------------------------------------------
//Edit a particular blog
app.get("/blogs/:id/edit" , (req , res) => {
    let { id } = req.params;
    let blog = blogs.find((b) => id === b.id);
    res.render("edit.ejs" , { blog });
})
//req.params -> data in form of json object (for HTML forms) (Also used when we want to extract and store using same variable name)
//req.body -> data in url (Also used when we want to extract and store using a different variable name)
app.patch("/blogs/:id" , (req , res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let blog = blogs.find((b) => id === b.id);
    blog.content = newContent;
    res.redirect("/blogs");
})
//------------------------Delete a blog-----------------------------------------------------------------
app.delete("/blogs/:id" , (req , res) => {
    let { id } = req.params;
    blogs = blogs.filter((b) => id !== b.id);
    res.redirect("/blogs");
})