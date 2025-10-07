// import fs from 'fs';
import moviesService from "./movies/index.js";
import express from "express";


const app = express();


import moviesRouter from './routes/movies-router.js'

/*
    Middleware
 */

// Use json parser for post data
// app.use(express.urlencoded({extended: false}));
// Use json parser for post data
app.use(express.json());

app.use((req, res, next) => {
    next();
});


/*
Routes
 */

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/movies', moviesRouter);

// Work with post form-data
app.post('/auth/login', (req, res) => {
    try {
        const {email, password} = req.body;

        return res.status(201).json({
            message: 'Login successful',
            user: {
                email,
                password
            }
        })
    } catch (err) {
        return res.status(400).json({
            message: 'Error',
            error: err.message
        })
    }
});


// Init server
app.listen(3000, () => {
    console.log('Example app listening on port 3000!');
});


const invokeAction = async ({action, id, title, genre}) => {
    try {
        switch (action) {
            case 'list':
                const movies = await moviesService.getAllMovies();
                console.log(movies);
                break;
            case 'get':
                const movie = await moviesService.getMovieById(id);
                if (!movie) {
                    console.log('No movie found');
                }
                console.log(movie);
                break;
            case 'add':
                const result = await moviesService.addMovie(title, genre);
                console.log(result);
                break;
            default:
                console.warn('Unknown action type!');
                break;

        }
    } catch (err) {
        console.error(err);
    }
}


// await invokeAction({action: 'get', "id": '8f1a9c3e-2b7d-4c9a-a8b0-1f4c2d7a9e01'});
// await invokeAction({action: 'add', title: 'One More', genre: ['drama', 'triller']});
// await invokeAction({action: 'list'});


//
// fs.readFile('./read.txt', 'utf8', (err, data) => {
//         if (err) {
//             console.error(err);
//         }
//         console.log(data);
//     }
// );
//
// fs.appendFile('./read.txt',
//     'Hello, this is a test write operation.' + Date.now() + "\n", (err, data) => {
//         if (err) {
//             console.error(err);
//         }
//         console.log('File written successfully');
//     })


// fs.unlink('./read.txt', (err) => {
//     if (err) {
//         console.error(err);
//     }
//     console.log('File unlinked successfully');
// })