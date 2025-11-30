import express from "express";
import {
  createMovie,
  deleteMovie,
  getAllMovies,
  getById,
  updateMovie,
} from "../Controllers/movieControllers.js";

//initialize router
const router = express.Router();

router.post("/create", createMovie);
router.get("/getAll", getAllMovies);
router.get("/getById/:id", getById);
router.put("/update/:id", updateMovie);
router.delete("/delete/:id", deleteMovie);

//export router
export default router;
