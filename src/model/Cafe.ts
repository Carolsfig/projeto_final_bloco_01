import { Produto } from "./Produto";

export class Cafe extends Produto {

    private _origem: string;
    private _tipoMoagem: string;

    constructor(id: number, nome: string, preco: number, origem: string, tipoMoagem: string){
        super(id, nome, preco);
        this._origem = origem;
        this._tipoMoagem = tipoMoagem;
    }

    public get origem(){
        return this._origem;
    }

    public set origem(origem: string){
        this._origem = origem;
    }

    public get tipoMoagem(){
        return this._tipoMoagem;
    }

    public set tipoMoagem(tipoMoagem: string){
        this._tipoMoagem = tipoMoagem;
    }

    public descricao(): string {
        return `Cafe ${this.nome} - Origem: ${this.origem}, Moagem:  ${this.tipoMoagem}`;
    }

}