import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import routes from './app/routes';


const app = express();
const PORT = process.env.PORT || 3000;

//lectura de body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});