const mongoose = require("mongoose");
exports.connectDatabase = async() => {
  mongoose.connect(
    await "mongodb+srv://surajghimire:suraj123@cluster0.p1lvmcp.mongodb.net/Blogs?appName=Cluster0"
  )
};
   console.log("Mangodb sanaga connect vayo haii");
 
