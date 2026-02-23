import mongoose from "mongoose";

export async function dbConnect() {
    try{
        let dbURL = process.env.DB_URL;
        return mongoose.connect(dbURL);
    }catch(error){
        return error;
    }
}