import mongoose from "mongoose";

const opportunitySchema = new mongoose.Schema({
    title: {
        type: String,
        require: true,
        trim: true,
    },
    company: {
        type: String,
        require: true,
        trim: true,
    },
    location: {
        type: String,
        require: true,
        trim: true,

    },
      duration: {
      type: String,
      required: true,
      trim: true,
    },
    course: {
      type: String,
      required: true,
      trim: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true, 
  }
);

const Opportunity = mongoose.model("Opportunity", opportunitySchema);

export default Opportunity;