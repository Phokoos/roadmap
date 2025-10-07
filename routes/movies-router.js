import express from "express";
import moviesService from "../movies/index.js";

const router = express.Router();

router.get('/', async (req, res) => {
    const movies = await moviesService.getAllMovies();
    res.json(movies);
}).get('/:id', async (req, res) => {
    const {id} = req.params;

    const movie = await moviesService.getMovieById(id);

    if (!movie) {
        return res.status(404).json({message: 'Movie not found'});
    }

    res.json(movie);
});

export default router;