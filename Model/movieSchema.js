import mongoose from "mongoose";

//Creating the schema

const movieSchema = mongoose.Schema({
  Name: {
    type: String,
    required: true,
  },
  Director: {
    type: String,
    required: true,
  },
  Rating: {
    type: Number,
    required: true,
  },
});

//Collection name
const movie = mongoose.model("movie", movieSchema);

//export for controller
export default movie;
