const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

const url = "mongodb+srv://garvitharkawat888_db_user:ztRnJnzgjfcSRENT@garvit.eogkusm.mongodb.net/Portfolio?retryWrites=true&w=majority";

const connectDB = async () => {
  try {
    await mongoose.connect(url);
    console.log("Database Connection Established");
  } catch (err) {
    console.log("Database Connection Failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;