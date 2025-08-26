import { Request, Response, NextFunction } from 'express';

export enum LogLevel {
    INFO = 'INFO',
    WARN = 'WARN',
    ERROR = 'ERROR',
    DEBUG = 'DEBUG'
}

export interface LogEntry {
    timestamp: string;
    level: LogLevel;
    message: string;
    method?: string;
    url?: string;
    statusCode?: number;
    responseTime?: number;
    userAgent?: string;
    ip?: string;
    userId?: number;
    error?: string;
    reason?: string;
    stack?: string;
    email?: string;
    role?: string;
    page?: string;
    limit?: string;
    categoria?: string;
    ativo?: string | boolean;
    total?: number;
    totalPages?: number;
    id?: number | string;
    nome?: string;
    dados?: any;
    atualizacoes?: any;
    preco?: number;
    userRole?: string;
    requiredRole?: string;
}

class Logger {
    private formatLog(entry: LogEntry): string {
        const { timestamp, level, message, method, url, statusCode, responseTime, userAgent, ip, userId, error, reason, stack, email, role, page, limit, categoria, ativo, total, totalPages, id, nome, dados, atualizacoes, preco, userRole, requiredRole } = entry;
        
        let logString = `[${timestamp}] [${level}] ${message}`;
        
        if (method && url) {
            logString += ` | ${method} ${url}`;
        }
        
        if (statusCode) {
            logString += ` | Status: ${statusCode}`;
        }
        
        if (responseTime) {
            logString += ` | Response Time: ${responseTime}ms`;
        }
        
        if (ip) {
            logString += ` | IP: ${ip}`;
        }
        
        if (userId) {
            logString += ` | User ID: ${userId}`;
        }
        
        if (email) {
            logString += ` | Email: ${email}`;
        }
        
        if (role) {
            logString += ` | Role: ${role}`;
        }
        
        if (page !== undefined) {
            logString += ` | Page: ${page}`;
        }
        
        if (limit !== undefined) {
            logString += ` | Limit: ${limit}`;
        }
        
        if (categoria) {
            logString += ` | Categoria: ${categoria}`;
        }
        
        if (ativo !== undefined) {
            logString += ` | Ativo: ${ativo}`;
        }
        
        if (total !== undefined) {
            logString += ` | Total: ${total}`;
        }
        
        if (totalPages !== undefined) {
            logString += ` | Total Pages: ${totalPages}`;
        }
        
        if (id !== undefined) {
            logString += ` | ID: ${id}`;
        }
        
        if (nome) {
            logString += ` | Nome: ${nome}`;
        }
        
        if (preco !== undefined) {
            logString += ` | Preço: ${preco}`;
        }
        
        if (userRole) {
            logString += ` | User Role: ${userRole}`;
        }
        
        if (requiredRole) {
            logString += ` | Required Role: ${requiredRole}`;
        }
        
        if (dados) {
            logString += ` | Dados: ${JSON.stringify(dados)}`;
        }
        
        if (atualizacoes) {
            logString += ` | Atualizações: ${JSON.stringify(atualizacoes)}`;
        }
        
        if (error) {
            logString += ` | Error: ${error}`;
        }
        
        if (reason) {
            logString += ` | Reason: ${reason}`;
        }
        
        if (stack) {
            logString += ` | Stack: ${stack}`;
        }
        
        return logString;
    }

    private log(level: LogLevel, message: string, details?: Partial<LogEntry>): void {
        const entry: LogEntry = {
            timestamp: new Date().toISOString(),
            level,
            message,
            ...details
        };

        const formattedLog = this.formatLog(entry);
        
        switch (level) {
            case LogLevel.ERROR:
                console.error(formattedLog);
                break;
            case LogLevel.WARN:
                console.warn(formattedLog);
                break;
            case LogLevel.DEBUG:
                console.log(formattedLog);
                break;
            default:
                console.log(formattedLog);
        }
    }

    info(message: string, details?: Partial<LogEntry>): void {
        this.log(LogLevel.INFO, message, details);
    }

    warn(message: string, details?: Partial<LogEntry>): void {
        this.log(LogLevel.WARN, message, details);
    }

    error(message: string, details?: Partial<LogEntry>): void {
        this.log(LogLevel.ERROR, message, details);
    }

    debug(message: string, details?: Partial<LogEntry>): void {
        this.log(LogLevel.DEBUG, message, details);
    }
}

export const logger = new Logger();

export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
    const startTime = Date.now();
    const { method, url, headers, ip } = req;
    
    logger.info('Incoming request', {
        method,
        url,
        ip: ip || req.connection.remoteAddress,
        userAgent: headers['user-agent']
    });

    res.on('finish', () => {
        const responseTime = Date.now() - startTime;
        const { statusCode } = res;
        
        logger.info('Request completed', {
            method,
            url,
            statusCode,
            responseTime
        });
    });

    next();
};

export const errorLogger = (error: Error, req: Request, res: Response, next: NextFunction): void => {
    logger.error('Application error', {
        method: req.method,
        url: req.url,
        error: error.message,
        stack: error.stack
    });
    
    next(error);
};
