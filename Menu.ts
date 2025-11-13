import readlinesync = require("readline-sync");
import { Cafe } from "./src/model/Cafe";
import { Acessorio } from "./src/model/Acessorio";
import { Produto } from "./src/model/Produto";
import { ProdutoController } from "./src/controller/ProdutoController";


export function main() {

    let repo: ProdutoController = new ProdutoController();

    const cafe1 = new Cafe(1, "Café Bourbon", 35, "Minas Gerais", "Moído");
    const cafe2 = new Cafe(2, "Café Catuaí", 42, "Espírito Santo", "Em grãos");
    const acessorio1 = new Acessorio(3, "Prensa Francesa", 120, "Preparo");
    const acessorio2 = new Acessorio(4, "Caneca térmica", 75, "Consumo");

    repo.salvar(cafe1);
    repo.salvar(cafe2);
    repo.salvar(acessorio1);
    repo.salvar(acessorio2);



    let opcao: number;

    while(true){

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("             E-Commerce Café Especial                ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Listar todos os Produtos             ");
        console.log("            3 - Atualizar Produto                    ");
        console.log("            4 - Excluir Produto                      ");
        console.log("            5 - Buscar Produto por ID                ");
        console.log("            6 - Sair                                ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if(opcao==6) {
            console.log("Café Especial encerra seu atendimento, obrigadx!");
            process.exit(0);
        }

        switch(opcao) {
            case 1:
                console.log("\n=== Cadastrar Produto ===");
                const tipo = readlinesync.question("Tipo (1 - Café / 2 - Acessório): ");

                const id = readlinesync.questionInt("ID: ");
                const nome = readlinesync.question("Nome: ");
                const preco = readlinesync.questionFloat("Preço: ");

                if (tipo === "1") {
                    const origem = readlinesync.question("Origem: ");
                    const moagem = readlinesync.question("Tipo de moagem: ");
                    repo.salvar(new Cafe(id, nome, preco, origem, moagem));
                } else {
                    const categoria = readlinesync.question("Categoria do acessório: ");
                    repo.salvar(new Acessorio(id, nome, preco, categoria));
                }
                break;

            case 2:
                console.log("\n=== Listar Todos os Produtos ===");
                repo.listarTodos();
                break;

            case 3:
                console.log("\n=== Atualizar Produto ===");
                const idAtualizar = readlinesync.questionInt("Digite o ID: ");
                const produtoExistente = repo.buscarPorId(idAtualizar);

                if (!produtoExistente) {
                    console.log("Produto não encontrado.");
                    break;
                }

                const novoNome = readlinesync.question("Novo nome: ");
                const novoPreco = readlinesync.questionFloat("Novo preço: ");
                produtoExistente["nome"] = novoNome;
                produtoExistente["preco"] = novoPreco;
                repo.atualizar(produtoExistente);
                break;

            case 4:
                console.log("\n=== Excluir Produto ===");
                const idExcluir = readlinesync.questionInt("Digite o ID: ");
                repo.deletar(idExcluir);
                break;

            case 5:
                console.log("\n=== Buscar Produto por ID ===");
                const idBuscar = readlinesync.questionInt("Digite o ID: ");
                const produtoEncontrado = repo.buscarPorId(idBuscar);
                if (produtoEncontrado)
                    console.log(`Encontrado: ${produtoEncontrado.descricao()}`);
                else
                    console.log("Produto não encontrado.");
                break;
                default:
                    console.log("\nOpção Inválida!\n");
                    break;


        }
    }

}

main()