import { Request, Response } from 'express';
import { db } from '../database';
import { CreateProdutoRequest, UpdateProdutoRequest, PaginatedResponse, Produto } from '../types';

export const listarProdutos = async (req: Request, res: Response): Promise<void> => {
    try {
        const { page = 1, limit = 10, categoria, ativo } = req.query;
        const pagina = parseInt(page as string);
        const limite = parseInt(limit as string);

        let produtos = await db.findAllProdutos();

        if (categoria) {
            produtos = produtos.filter(p => 
                p.categoria.toLowerCase().includes((categoria as string).toLowerCase())
            );
        }

        if (ativo !== undefined) {
            const ativoBool = ativo === 'true';
            produtos = produtos.filter(p => p.ativo === ativoBool);
        }

        const total = produtos.length;
        const totalPaginas = Math.ceil(total / limite);
        const inicio = (pagina - 1) * limite;
        const fim = inicio + limite;
        const produtosPaginados = produtos.slice(inicio, fim);

        const resposta: PaginatedResponse<Produto> = {
            data: produtosPaginados,
            total,
            page: pagina,
            limit: limite,
            totalPages: totalPaginas
        };

        res.json({
            success: true,
            data: resposta
        });
    } catch (erro) {
        res.status(500).json({
            success: false,
            error: 'Erro interno do servidor'
        });
    }
};

export const buscarProdutoPorId = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const idProduto = parseInt(id);
        
        if (isNaN(idProduto)) {
            res.status(400).json({
                success: false,
                error: 'ID inválido'
            });
            return;
        }

        const produto = await db.findProdutoById(idProduto);

        if (!produto) {
            res.status(404).json({
                success: false,
                error: 'Produto não encontrado'
            });
            return;
        }

        res.json({
            success: true,
            data: produto
        });
    } catch (erro) {
        res.status(500).json({
            success: false,
            error: 'Erro interno do servidor'
        });
    }
};

export const criarProduto = async (req: Request, res: Response): Promise<void> => {
    try {
        const dadosProduto: CreateProdutoRequest = req.body;
        
        await db.createProduto({
            ...dadosProduto,
            ativo: true
        });

        res.status(201).json({
            success: true,
            message: 'Produto criado'
        });
    } catch (erro) {
        res.status(500).json({
            success: false,
            error: 'Erro interno do servidor'
        });
    }
};

export const atualizarProduto = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const idProduto = parseInt(id);
        const atualizacoes: UpdateProdutoRequest = req.body;

        if (isNaN(idProduto)) {
            res.status(400).json({
                success: false,
                error: 'ID inválido'
            });
            return;
        }

        const produtoAtualizado = await db.updateProduto(idProduto, atualizacoes as unknown as Record<string, unknown>);

        if (!produtoAtualizado) {
            res.status(404).json({
                success: false,
                error: 'Produto não encontrado'
            });
            return;
        }

        res.json({
            success: true,
            message: 'Produto atualizado'
        });
    } catch (erro) {
        res.status(500).json({
            success: false,
            error: 'Erro interno do servidor'
        });
    }
};

export const deletarProduto = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const idProduto = parseInt(id);

        if (isNaN(idProduto)) {
            res.status(400).json({
                success: false,
                error: 'ID inválido'
            });
            return;
        }

        const deletado = await db.deleteProduto(idProduto);

        if (!deletado) {
            res.status(404).json({
                success: false,
                error: 'Produto não encontrado'
            });
            return;
        }

        res.status(404).json({
            success: true,
            error: 'Produto deletado com sucesso!'
        });
    } catch (erro) {
        res.status(500).json({
            success: false,
            error: 'Erro interno do servidor'
        });
    }
};