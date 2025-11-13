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
        console.log("            1 - Cafés                          ");
        console.log("            2 - Kits               ");
        console.log("            3 - Acessórios              ");
        console.log("            4 - Assinaturas             ");
        console.log("            5 - Sobre nós                        ");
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
                console.log("\n=== Cafés Especiais ===");
                repo.listarPorTipo("Cafe");
                break;
            case 2:
                console.log("\n=== Kits ===");
                console.log("Kits prontos em breve ☕ (funcionalidade futura)");
                break;
            case 3:
                console.log("\n=== Acessórios ===");
                repo.listarPorTipo("Acessorio");
                break;
            case 4:
                console.log("\n=== Planos de Assinaturas ☕ ===\n");
                console.log(" 1  Plano Essencial — R$ 49,90/mês");
                console.log("   • 250g de café selecionado todo mês");
                console.log("   • Envio gratuito para todo o Brasil\n");

                console.log(" 2  Plano Premium — R$ 89,90/mês");
                console.log("   • 500g de cafés de origem única");
                console.log("   • Brindes e acessórios exclusivos");
                console.log("   • Frete grátis + prioridade no envio\n");

                console.log(" 3  Plano Degustação — R$ 29,90/mês");
                console.log("   • 3 amostras de cafés especiais");
                console.log("   • Ideal para conhecer novos sabores\n");

                console.log("Assine já e receba café fresco todo mês!");
                break;
            case 5:
                console.log("\n=== Sobre nós ===");
                console.log("Somos apaixonados por cafés especiais! 🌱");
                console.log("Do produtor à sua xícara, com qualidade e propósito.");
                break;
            default:
                console.log("\nOpção Inválida!\n");
                break;


        }
    }

}

main()