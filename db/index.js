import mongoose from "mongoose";
import DB_Name from "../constants.js";

const connectDB = async() =>{
    try {
        const connectionInstance = await mongoose.connect(`mongodb+srv://Harshad-027:Harshad@cluster0.3umjs.mongodb.net/${DB_Name}`)
    } catch (error) {
        console.log("Error at db/connectDB", error );
        process.exit(1)
    }
}

export default connectDB;