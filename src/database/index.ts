import { Usuario, Produto } from '../types';
import bcrypt from 'bcryptjs';

class InMemoryDatabase {
    private usuarios: Map<number, Usuario> = new Map();
    private produtos: Map<number, Produto> = new Map();
    private proximoIdUsuario: number = 1;
    private proximoIdProduto: number = 1;

    constructor() {
        this.inicializarDados();
    }

    private async inicializarDados() {
        const senhaHash = await bcrypt.hash('admin123', 10);
        const adminUsuario: Usuario = {
            id: this.proximoIdUsuario++,
            email: 'admin@loja.com',
            senha: senhaHash,
            nome: 'Administrador',
            role: 'admin',
            ativo: true,
            dataCriacao: new Date()
        };
        this.usuarios.set(adminUsuario.id, adminUsuario);
    }

    async findUsuarioByEmail(email: string): Promise<Usuario | undefined> {
        return Array.from(this.usuarios.values()).find(u => u.email === email);
    }

    async findUsuarioById(id: number): Promise<Usuario | undefined> {
        return this.usuarios.get(id);
    }

    async createUsuario(usuario: Omit<Usuario, 'id' | 'dataCriacao'>): Promise<Usuario> {
        const novoUsuario: Usuario = {
            ...usuario,
            id: this.proximoIdUsuario++,
            dataCriacao: new Date()
        };
        this.usuarios.set(novoUsuario.id, novoUsuario);
        return novoUsuario;
    }

    async findAllProdutos(): Promise<Produto[]> {
        return Array.from(this.produtos.values());
    }

    async findProdutoById(id: number): Promise<Produto | undefined> {
        return this.produtos.get(id);
    }

    async createProduto(produto: Omit<Produto, 'id' | 'dataCriacao' | 'dataAtualizacao'>): Promise<Produto> {
        const novoProduto: Produto = {
            ...produto,
            id: this.proximoIdProduto++,
            dataCriacao: new Date(),
            dataAtualizacao: new Date()
        };
        this.produtos.set(novoProduto.id, novoProduto);
        return novoProduto;
    }

    async updateProduto(id: number, atualizacoes: Partial<Omit<Produto, 'id' | 'dataCriacao'>>): Promise<Produto | null> {
        const produto = this.produtos.get(id);
        if (!produto) return null;

        const produtoAtualizado: Produto = {
            ...produto,
            ...atualizacoes,
            dataAtualizacao: new Date()
        };
        this.produtos.set(id, produtoAtualizado);
        return produtoAtualizado;
    }

    async deleteProduto(id: number): Promise<boolean> {
        return this.produtos.delete(id);
    }

    async findProdutosByFilters(filtros: { categoria?: string; ativo?: boolean }): Promise<Produto[]> {
        let produtos = Array.from(this.produtos.values());
        
        if (filtros.categoria) {
            produtos = produtos.filter(p => p.categoria.toLowerCase().includes(filtros.categoria!.toLowerCase()));
        }
        
        if (filtros.ativo !== undefined) {
            produtos = produtos.filter(p => p.ativo === filtros.ativo);
        }
        
        return produtos;
    }
}

export const db = new InMemoryDatabase();
