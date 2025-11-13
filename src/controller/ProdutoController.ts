import { Produto } from "../model/Produto";
import { IProdutoRepository } from "../repository/IProdutoRepository";

export class ProdutoController implements IProdutoRepository {

    private produtos: Array<Produto> = new Array<Produto>();

    salvar(produto: Produto): void {
        this.produtos.push(produto);
    }

    buscarPorId(id: number): Produto | undefined {
        return this.produtos.find((p) => p.id === id);
    }

    atualizar(produto: Produto): void {
        this.deletar(produto.id);
        this.salvar(produto);
    }

    deletar(id: number): void {
        this.produtos = this.produtos.filter((p) => p.id !== id);
    }

    listarTodos(): void {
        console.log("Produtos cadastrados:");
        this.produtos.forEach((p) => console.log(p.descricao()));
    }

    listarPorTipo(tipo: string): void {
        this.produtos
            .filter(p => p.constructor.name === tipo)
            .forEach(p => console.log(p.descricao()));
}
}