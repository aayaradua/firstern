// seed.js
import mongoose from "mongoose";
import Opportunity from "./models/Opportunity.js";
import fs from "fs";

const run = async () => {
  await mongoose.connect("mongodb+srv://aayaradua:ululalbab2018@cluster-1.dharfjb.mongodb.net/firstern?retryWrites=true&w=majority&appName=Cluster-1");

  const data = JSON.parse(fs.readFileSync("./opportunities.json", "utf-8"));

  await Opportunity.deleteMany({});
  await Opportunity.insertMany(data);

  console.log("Database seeded with opportunities!");
  process.exit();
};

run().catch((err) => console.error(err));
