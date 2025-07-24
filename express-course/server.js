import express from 'express';
import path from 'path';
import posts from './routes/posts.js'
import logger from './middleware/logger.js'

const PORT = process.env.PORT || 8000;

const app = express();

// Body parser Middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}))
app.use(logger);

// setup static folder
// app.use(express.static(path.join(__dirname, 'public')));

//routes

app.use('/api/posts', posts)

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`)
});

