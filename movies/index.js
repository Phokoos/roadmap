import fs from 'fs/promises';
import path from 'path';

const filePath = path.resolve('movies', 'movies.json');


export const getAllMovies = async () => {
    const data = await fs.readFile(filePath, 'utf-8');

    return JSON.parse(data);
};

export const getMovieById = async (id) => {
    const movies = await getAllMovies();
    return movies.find(movie => movie.id === id) || null;
}

export const addMovie = async (title, genre) => {

    const movies = await getAllMovies();

    const movie = {id: Date.now().toString(), title, genre};

    movies.push(movie);

    await fs.writeFile(filePath, JSON.stringify(movies, null, 2));

    return movie;

};

export default {
    getAllMovies,
    addMovie,
    getMovieById
};