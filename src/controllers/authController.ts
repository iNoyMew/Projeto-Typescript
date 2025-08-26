import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../database';
import { generateToken } from '../middleware/auth';
import { LoginResponse } from '../types';
import { logger } from '../middleware/logger';

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, senha } = req.body;
        
        logger.info('Tentativa de login', { email });

        const usuario = await db.findUsuarioByEmail(email);
        if (!usuario) {
            logger.warn('Login falhou - usuário não encontrado', { email });
            res.status(401).json({
                success: false,
                error: 'Email ou senha inválidos'
            });
            return;
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) {
            logger.warn('Login falhou - senha inválida', { email, userId: usuario.id });
            res.status(401).json({
                success: false,
                error: 'Email ou senha inválidos'
            });
            return;
        }

        if (!usuario.ativo) {
            logger.warn('Login falhou - usuário inativo', { email, userId: usuario.id });
            res.status(401).json({
                success: false,
                error: 'Usuário inativo'
            });
            return;
        }

        const token = generateToken({
            id: usuario.id,
            email: usuario.email,
            nome: usuario.nome,
            role: usuario.role
        });

        const resposta: LoginResponse = {
            token,
            usuario: {
                id: usuario.id,
                email: usuario.email,
                nome: usuario.nome,
                role: usuario.role,
                ativo: usuario.ativo,
                dataCriacao: usuario.dataCriacao
            }
        };

        logger.info('Login realizado com sucesso', { 
            email, 
            userId: usuario.id, 
            role: usuario.role 
        });

        res.json({
            success: true,
            data: resposta,
            message: 'Login realizado com sucesso'
        });
    } catch (erro) {
        logger.error('Erro interno no login', { 
            error: String(erro), 
            email: req.body.email 
        });
        res.status(500).json({
            success: false,
            error: 'Erro interno do servidor'
        });
    }
};
