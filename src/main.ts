import app from './app';
import { logger } from './middleware/logger';

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        logger.info('Iniciando servidor...');
        logger.info('Banco de dados inicializado');
        
        const server = app.listen(PORT, () => {
            logger.info(`Servidor rodando em http://localhost:${PORT}`);
        });

        process.on('unhandledRejection', (reason) => {
            logger.error('Unhandled Rejection:', { reason: String(reason) });
            server.close(() => process.exit(1));
        });

        process.on('uncaughtException', (error) => {
            logger.error('Uncaught Exception:', { error: error.message, stack: error.stack });
            server.close(() => process.exit(1));
        });

        process.on('SIGTERM', () => {
            logger.info('SIGTERM recebido, fechando servidor...');
            server.close(() => {
                logger.info('Servidor fechado');
                process.exit(0);
            });
        });

        process.on('SIGINT', () => {
            logger.info('SIGINT recebido, fechando servidor...');
            server.close(() => {
                logger.info('Servidor fechado');
                process.exit(0);
            });
        });
    } catch (error) {
        logger.error('Erro ao iniciar servidor:', { error: String(error) });
        process.exit(1);
    }
}

startServer();