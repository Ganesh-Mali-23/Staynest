if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js")


const MONGO_URL = process.env.MongoDB_Atlas;
async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => (
        {...obj , owner : "6ad48a962c52b1d161f481f4"}
     ));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

main()
    .then(async () => {
        console.log("Database connected");
        await initDB();
        await mongoose.connection.close();
    })
    .catch((err) => {
        console.log(err);
        process.exit(1);
    });


    
    
    