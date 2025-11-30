import movie from "../Model/movieSchema.js";

//Creating new movie document in db with mongoose

export const createMovie = async (req, res) => {
  try {
    const newMovie = new movie(req.body);
    await newMovie.save();
    res
      .status(200)
      .json({ message: "The Movie is created successfully", data: newMovie });
  } catch (error) {
    res.status(503).json({ message: "Error while creating the movie" });
  }
};

//Get all movie in the movies

export const getAllMovies = async (req, res) => {
  try {
    const getData = await movie.find();
    res
      .status(200)
      .json({ message: "The data fetched successfully", data: getData });
  } catch (error) {
    res.status(503).json({ message: "Error while creating the movie" });
  }
};

//get movie by id

export const getById = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await movie.findById(id);
    if (!result) {
      return res.status(404).json({
        message: "The specific  id is not found in the data base",
      });
    }
    res.status(200).json({
      message: "The specific data is fetched successfully",
      data: result,
    });
  } catch (error) {
    res.status(503).json({ message: "Error while creating the movie" });
  }
};

//update the specific movie by Id
export const updateMovie = async (req, res) => {
  try {
    const id = req.params.id;
    const { Name, Director, Rating } = req.body;
    const result = await movie.findByIdAndUpdate(
      { _id: id },
      { Name, Director, Rating },
      { new: true }
    );
    if (!result) {
      return res.status(403).json({ message: "The given Id is not in the DB" });
    }
    res
      .status(200)
      .json({ message: "the Data is Updated successfully", data: result });
  } catch (error) {
    res.status(503).json({ message: "Error while Updating the movie" });
  }
};

//Delete the Movie
export const deleteMovie = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await movie.findByIdAndDelete({ _id: id });
    if (!deleted) {
      return res.status(403).json({ message: "The given id is not present" });
    }
    const remainMovie = await movie.find();
    res.status(200).json({
      message: "The movie is deleted successfully",
      data: remainMovie,
    });
  } catch (error) {
    res.status(503).json({ message: "Error while deleting the movie" });
  }
};
