interface Usuario {
    id: number;
    nome: string;
    email: string;
    ativo: boolean;
}

class GerenciadorUsuarios {
    private usuarios: Usuario[] = [];

    adicionarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario);
        console.log(`Usuário ${usuario.nome} adicionado com sucesso!`);
    }

    buscarUsuarioPorId(id: number): Usuario | undefined {
        return this.usuarios.find(usuario => usuario.id === id);
    }

    listarUsuarios(): Usuario[] {
        return [...this.usuarios];
    }

    removerUsuario(id: number): boolean {
        const index = this.usuarios.findIndex(usuario => usuario.id === id);
        if (index !== -1) {
            this.usuarios.splice(index, 1);
            console.log(`Usuário com ID ${id} removido com sucesso!`);
            return true;
        }
        return false;
    }
}

function criarArray<T>(item: T, quantidade: number): T[] {
    return Array(quantidade).fill(item);
}

function main(): void {
    console.log("🚀 Projeto TypeScript iniciado com sucesso!");

    const gerenciador = new GerenciadorUsuarios();

    const usuario1: Usuario = {
        id: 1,
        nome: "João Silva",
        email: "joao@email.com",
        ativo: true
    };
    
    const usuario2: Usuario = {
        id: 2,
        nome: "Maria Santos",
        email: "maria@email.com",
        ativo: true
    };
    
    gerenciador.adicionarUsuario(usuario1);
    gerenciador.adicionarUsuario(usuario2);

    console.log("\n📋 Lista de usuários:");
    const usuarios = gerenciador.listarUsuarios();
    usuarios.forEach(usuario => {
        console.log(`- ${usuario.nome} (${usuario.email})`);
    });

    const numeros = criarArray<number>(42, 3);
    console.log("\n🔢 Array criado com função genérica:", numeros);

    type Status = "ativo" | "inativo" | "pendente";
    const status: Status = "ativo";
    console.log("\n📊 Status do sistema:", status);

    async function exemploAsync(): Promise<string> {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve("Operação assíncrona concluída!");
            }, 1000);
        });
    }

    exemploAsync().then(resultado => {
        console.log(resultado);
    });
}

main(); 