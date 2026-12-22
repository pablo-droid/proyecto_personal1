import express from 'express'
import 'dotenv/config';
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { corsOptions } from './config/corsConfig.js';
import routerUser from './routes/routerUser.js'
import routerModels from './routes/routerModels.js'
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', routerUser);
app.use('/api/models', routerModels);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`server running on port: ${PORT}`);
});