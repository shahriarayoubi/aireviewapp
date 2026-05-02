import express from 'express';
import dotenv from 'dotenv';
import router from './routes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(router);

dotenv.config();

app.use(express.json());

app.listen(port, () => {
   console.log(`Server is running on http://localhost:${port}`);
});
