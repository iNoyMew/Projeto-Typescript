export interface Usuario {
    id: number;
    email: string;
    senha: string;
    nome: string;
    role: 'admin' | 'user';
    ativo: boolean;
    dataCriacao: Date;
}

export interface Produto {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    categoria: string;
    estoque: number;
    ativo: boolean;
    dataCriacao: Date;
    dataAtualizacao: Date;
}

export interface LoginRequest {
    email: string;
    senha: string;
}

export interface LoginResponse {
    token: string;
    usuario: Omit<Usuario, 'senha'>;
}

export interface CreateProdutoRequest {
    nome: string;
    descricao: string;
    preco: number;
    categoria: string;
    estoque: number;
}

export interface UpdateProdutoRequest extends Partial<CreateProdutoRequest> {
    id: number;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
