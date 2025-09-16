import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import { logger } from './utils/logger.js';
import errorHandler from './middlewares/errorHandler.js';
import { connectDB } from './config/db.js';
import adminRoutes from './routes/adminRoutes.js'
import userRoutes from './routes/userRoutes.js';
import { globalApiLimiter } from './middlewares/rateLimit.js';
import xss from 'xss';
import mongoSanitize from 'express-mongo-sanitize';
import helmet from 'helmet';

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;  

app.use(globalApiLimiter);
 
app.use(helmet());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());  

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);

app.use(errorHandler);
app.use(mongoSanitize());  

app.listen(PORT, () => {
    logger.info(`Server is running on http://localhost:${PORT}`);
});