import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import annotationsRouter from './routes/annotations.js';
import imagesRouter from './routes/images.js';


const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));


app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/annotations', annotationsRouter);
app.use('/images', imagesRouter);


export default app;