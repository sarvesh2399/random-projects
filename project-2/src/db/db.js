const mongoose = require("mongoose");

async function conenctDB(){
    await mongoose.connect("mongodb+srv://learning:lBSAl4YlxBjAGeYM@backend-learning-mern.s85hin2.mongodb.net/db-I");
    console.log("DB connected")
}

module.exports = conenctDB