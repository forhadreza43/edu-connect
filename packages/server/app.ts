import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import router from './routes/index.ts';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
   cors({
      origin: (origin, callback) => {
         callback(null, origin);
      },
      credentials: true,
   })
);

// root route 
app.get('/', (req, res) => {
   res.send('Edu-Connect Server Running');
});

app.use('/api', router);

export default app;
