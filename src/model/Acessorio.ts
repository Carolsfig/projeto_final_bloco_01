import { Produto } from "./Produto";

export class Acessorio extends Produto {
  private _categoria: string;

  constructor(id: number, nome: string, preco: number, categoria: string) {
    super(id, nome, preco);
    this._categoria = categoria;
  }

  descricao(): string {
    return `Acessório: ${this.nome} (${this._categoria})`;
  }
}