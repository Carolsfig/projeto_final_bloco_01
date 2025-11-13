import { Produto } from "../model/Produto";

export interface IProdutoRepository {
    salvar(produto: Produto): void;
    buscarPorId(id: number): Produto | undefined;
    atualizar(produto: Produto): void;
    deletar(id: number): void;
    listarTodos(): void;
}