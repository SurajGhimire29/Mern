//const app = require("express")()
//Aletrnative way
const { connectDatabase } = require("./database/database");
const Blog = require("./Model/blogModel");
const express = require("express");
const app = express();
// const mongoose = require("mongoose");
connectDatabase();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "yo home page haii",
    status: 200,
    rollnumber: 21,
    location: "pokhara",
    phonenumber: 9814151831,
  });
  // res.send("hello i am from Home page")
});

app.listen(3000, (req, res) => {
  console.log("Node js started at port 3000");
});
app.get("/About", (req, res) => {
  res.send("This is About page");
});
app.get("/contact", (req, res) => {
  res.send("This is Contact page");
});
app.listen(3000, (req, res) => {
  console.log("Node js started at port 3000");
});
//create blog api
app.post("/createBlog", async (req, res) => {
  // const title = req.body.title;
  // const subtitle = req.body.subtitle;
  // const description = req.body.description;

  const { title, subtitle, description } = req.body;
  console.log(req.body);

  await Blog.create({
    title: title,
    subtitle: subtitle,
    description: description,
  });

  res.json({
    status: 201,
    message: "blog created successfully",
  });
});
app.get("/blogs", async (req, res) => {
  const blogs = await Blog.find();

  if (blogs.length == 0) {
    res.json({
      status: 404,



      message: "Empty Blog",
    });
  } else {
    res.json({
      status: 200,
      message: "Blogs Fetched Successfully",
      data: blogs,
    });
  }
});
app.get("/blogs/:id",async(req,res)=>{
    console.log(req.params.id);
    const id = req.params.id;
    const blog = await Blog.find({_id:id});

    res.status(200).json({
        message:"Blogs Fetched successfully",
        data: blog,
    })
})

// mongodb+srv://surajghimire:suraj123@cluster0.p1lvmcp.mongodb.net/?appName=Cluster0
