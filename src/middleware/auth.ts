import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../database';
import { logger } from './logger';

const JWT_SECRET = process.env.JWT_SECRET || 'sua_chave_secreta_aqui';

export interface AuthRequest extends Request {
    usuario?: {
        id: number;
        email: string;
        nome: string;
        role: string;
    };
}

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        
        if (!token) {
            logger.warn('Tentativa de acesso sem token', {
                method: req.method,
                url: req.url,
                ip: req.ip || req.connection.remoteAddress
            });
            
            return res.status(401).json({
                success: false,
                error: 'Token de acesso não fornecido'
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET) as { id: number; email: string; nome: string; role: string };
        const usuario = await db.findUsuarioById(decoded.id);

        if (!usuario || !usuario.ativo) {
            logger.warn('Token inválido ou usuário inativo', {
                method: req.method,
                url: req.url,
                userId: decoded.id,
                ip: req.ip || req.connection.remoteAddress
            });
            
            return res.status(401).json({
                success: false,
                error: 'Usuário não encontrado ou inativo'
            });
        }

        req.usuario = {
            id: usuario.id,
            email: usuario.email,
            nome: usuario.nome,
            role: usuario.role
        };

        logger.info('Usuário autenticado com sucesso', {
            method: req.method,
            url: req.url,
            userId: usuario.id,
            email: usuario.email,
            role: usuario.role
        });

        next();
    } catch (error) {
        logger.error('Erro na autenticação', {
            method: req.method,
            url: req.url,
            error: String(error),
            ip: req.ip || req.connection.remoteAddress
        });
        
        return res.status(401).json({
            success: false,
            error: 'Token inválido'
        });
    }
};

export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.usuario?.role !== 'admin') {
        logger.warn('Tentativa de acesso não autorizado', {
            method: req.method,
            url: req.url,
            userId: req.usuario?.id,
            userRole: req.usuario?.role,
            requiredRole: 'admin'
        });
        
        return res.status(403).json({
            success: false,
            error: 'Acesso negado. Apenas administradores podem realizar esta ação.'
        });
    }
    
    logger.info('Acesso administrativo autorizado', {
        method: req.method,
        url: req.url,
        userId: req.usuario.id,
        role: req.usuario.role
    });
    
    next();
};

export const generateToken = (usuario: { id: number; email: string; nome: string; role: string }): string => {
    logger.info('Gerando token JWT', {
        userId: usuario.id,
        email: usuario.email,
        role: usuario.role
    });
    
    return jwt.sign(usuario, JWT_SECRET, { expiresIn: '24h' });
};
