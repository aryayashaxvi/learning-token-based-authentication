const mongoose = require('mongoose')


async function connectiDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database connected successfully")
    }
    catch (err){
        console.error("Database connection error:", err);
    }
}

module.exports = connectiDB;