import { Request, Response, NextFunction } from 'express';
import { logger } from './logger';

const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const isNotEmpty = (valor: unknown): boolean => {
    return typeof valor === 'string' && valor.trim().length > 0;
};

const isPositiveNumber = (valor: unknown): boolean => {
    return typeof valor === 'number' && valor > 0;
};



export const validateLogin = (req: Request, res: Response, next: NextFunction): void => {
    const { email, senha } = req.body;

    if (!email || !isNotEmpty(email)) {
        logger.warn('Validação de login falhou - email obrigatório', {
            method: req.method,
            url: req.url,
            email: email || 'não fornecido'
        });
        
        res.status(400).json({
            success: false,
            error: 'Email é obrigatório'
        });
        return;
    }

    if (!isValidEmail(email)) {
        logger.warn('Validação de login falhou - email inválido', {
            method: req.method,
            url: req.url,
            email
        });
        
        res.status(400).json({
            success: false,
            error: 'Email deve ser um email válido'
        });
        return;
    }

    if (!senha || !isNotEmpty(senha)) {
        logger.warn('Validação de login falhou - senha obrigatória', {
            method: req.method,
            url: req.url,
            email
        });
        
        res.status(400).json({
            success: false,
            error: 'Senha é obrigatória'
        });
        return;
    }

    logger.info('Validação de login bem-sucedida', {
        method: req.method,
        url: req.url,
        email
    });

    next();
};

export const validateCreateProduto = (req: Request, res: Response, next: NextFunction): void => {
    const { nome, descricao, preco, categoria, estoque } = req.body;

    if (!nome || !isNotEmpty(nome)) {
        logger.warn('Validação de produto falhou - nome obrigatório', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Nome é obrigatório'
        });
        return;
    }

    if (!descricao || !isNotEmpty(descricao)) {
        logger.warn('Validação de produto falhou - descrição obrigatória', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Descrição é obrigatória'
        });
        return;
    }

    if (!preco || !isPositiveNumber(preco)) {
        logger.warn('Validação de produto falhou - preço inválido', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Preço deve ser um número positivo'
        });
        return;
    }

    if (!categoria || !isNotEmpty(categoria)) {
        logger.warn('Validação de produto falhou - categoria obrigatória', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Categoria é obrigatória'
        });
        return;
    }


    logger.info('Validação de produto bem-sucedida', {
        method: req.method,
        url: req.url,
        nome,
        categoria,
        preco
    });

    next();
};

export const validateUpdateProduto = (req: Request, res: Response, next: NextFunction): void => {
    const { nome, descricao, preco, categoria, estoque } = req.body;

    if (nome !== undefined && !isNotEmpty(nome)) {
        logger.warn('Validação de atualização falhou - nome vazio', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Nome não pode estar vazio'
        });
        return;
    }

    if (descricao !== undefined && !isNotEmpty(descricao)) {
        logger.warn('Validação de atualização falhou - descrição vazia', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Descrição não pode estar vazia'
        });
        return;
    }

    if (preco !== undefined && !isPositiveNumber(preco)) {
        logger.warn('Validação de atualização falhou - preço inválido', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Preço deve ser um número positivo'
        });
        return;
    }

    if (categoria !== undefined && !isNotEmpty(categoria)) {
        logger.warn('Validação de atualização falhou - categoria vazia', {
            method: req.method,
            url: req.url,
            dados: req.body
        });
        
        res.status(400).json({
            success: false,
            error: 'Categoria não pode estar vazia'
        });
        return;
    }



    logger.info('Validação de atualização bem-sucedida', {
        method: req.method,
        url: req.url,
        dados: req.body
    });

    next();
};

export const validateProdutoId = (req: Request, res: Response, next: NextFunction): void => {
    const { id } = req.params;

    if (!id) {
        logger.warn('Validação de ID falhou - ID não fornecido', {
            method: req.method,
            url: req.url
        });
        
        res.status(400).json({
            success: false,
            error: 'ID é obrigatório'
        });
        return;
    }

    const idNum = parseInt(id);
    if (isNaN(idNum) || idNum < 1) {
        logger.warn('Validação de ID falhou - ID inválido', {
            method: req.method,
            url: req.url,
            id
        });
        
        res.status(400).json({
            success: false,
            error: 'ID deve ser um número maior que 0'
        });
        return;
    }

    logger.info('Validação de ID bem-sucedida', {
        method: req.method,
        url: req.url,
        id: idNum
    });

    next();
};

export const validatePagination = (req: Request, res: Response, next: NextFunction): void => {
    const { page, limit, ativo } = req.query;

    if (page !== undefined) {
        const pagina = parseInt(page as string);
        if (isNaN(pagina) || pagina < 1) {
            logger.warn('Validação de paginação falhou - página inválida', {
                method: req.method,
                url: req.url,
                page: page as string
            });
            
            res.status(400).json({
                success: false,
                error: 'Página deve ser um número maior que 0'
            });
            return;
        }
    }

    if (limit !== undefined) {
        const limite = parseInt(limit as string);
        if (isNaN(limite) || limite < 1) {
            logger.warn('Validação de paginação falhou - limite inválido', {
                method: req.method,
                url: req.url,
                limit: limit as string
            });
            
            res.status(400).json({
                success: false,
                error: 'Limite deve ser um número maior que 0'
            });
            return;
        }
    }

    if (ativo !== undefined && ativo !== 'true' && ativo !== 'false') {
        logger.warn('Validação de paginação falhou - ativo inválido', {
            method: req.method,
            url: req.url,
            ativo: ativo as string
        });
        
        res.status(400).json({
            success: false,
            error: 'Ativo deve ser true ou false'
        });
        return;
    }

    logger.info('Validação de paginação bem-sucedida', {
        method: req.method,
        url: req.url,
        page: page as string,
        limit: limit as string,
        ativo: ativo as string
    });

    next();
};

export const validateRequest = (validationFunction: (req: Request, res: Response, next: NextFunction) => void) => {
    return validationFunction;
};

export const validateParams = (validationFunction: (req: Request, res: Response, next: NextFunction) => void) => {
    return validationFunction;
};

export const validateQuery = (validationFunction: (req: Request, res: Response, next: NextFunction) => void) => {
    return validationFunction;
};