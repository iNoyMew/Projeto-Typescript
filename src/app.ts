import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import produtoRoutes from './routes/produtos';
import { requestLogger, errorLogger } from './middleware/logger';

const app = express();

app.use(cors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger);

app.use('/api/auth', authRoutes);
app.use('/api/produtos', produtoRoutes);

app.use(errorLogger);

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Erro:', err);
    res.status(500).json({
        success: false,
        error: err.message || 'Erro interno do servidor'
    });
});

app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Rota não encontrada'
    });
});

export default app;
