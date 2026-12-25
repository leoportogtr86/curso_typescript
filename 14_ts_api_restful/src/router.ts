import { Router, Request, Response } from "express";
import {
  createMovie,
  findMovieById,
  getAllMovies,
  removeMovie,
  updateMovie,
} from "./controllers/movieController";

// validations
import { validate } from "./middleware/handleValidations";
import { movieCreateValidation, movieIdValidation } from "./middleware/movieValidations";

const router = Router();

export default router
  .get("/test", (req: Request, res: Response) => {
    res.status(200).send("API Working");
  })
  .post("/movie", movieCreateValidation(), validate, createMovie)
  .get("/movie/:id", movieIdValidation(), validate, findMovieById)
  .get("/movie", getAllMovies)
  .delete("/movie/:id", movieIdValidation(), validate, removeMovie)
  .patch("/movie/:id", movieIdValidation(), movieCreateValidation(), validate, updateMovie);
