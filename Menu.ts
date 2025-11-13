import readlinesync = require("readline-sync");

export function main() {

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
                console.log("\n\nListar cafés especiais:\n\n");
                break;
            case 2:
                console.log("\n\nListar Kits:\n\n");
                break;
            case 3:
                console.log("\n\nListar acessórios:\n\n");
                break;
            case 4:
                console.log("\n\nListar planos de assinatura:\n\n");
                break;
            case 5:
                console.log("\n\nSobre nós\n\n");
                break;
            default:
                console.log("\nOpção Inválida!\n");
                break;


        }
    }

}

main()