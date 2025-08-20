import express from 'express';
import routes from './routes';
import cors from 'cors';
import './database';
import dotenv from 'dotenv';
dotenv.config({ path: '.env' });

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());
app.use(routes);

const port = process.env.APP_PORT || 3333;

app.listen(port, () => console.log(`Server started on port ${port}`));
