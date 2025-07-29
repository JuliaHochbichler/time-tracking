import express from 'express';
import overview from './routes/overview.js';
import errorHandler from './middleware/error.js';
import notFound from './middleware/notFound.js';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.use('/overview', overview);

app.use(notFound);
app.use(errorHandler);



app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));



