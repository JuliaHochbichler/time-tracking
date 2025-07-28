import express from 'express';
import overview from './routes/overview.js';
import errorHandler from './middleware/error.js';
import notFound from './middleware/notFound.js';

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/overview', overview);

app.use(errorHandler);
app.use(notFound);


app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));



