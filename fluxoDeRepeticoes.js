let exercicio = 10;

switch (exercicio) {
    case 1:
        Listarnomescomforof();
        break;
    case 2:
        Somarvalorescomforof();
        break;
    case 3:
        Exibirpropriedadesdeumobjetocomforin();
        break;
    case 4:
        Contarquantaspropriedadestemumobjeto();
        break;
    case 5:
        Concatenarnomesemumastringcomforof();
        break;
    case 6:
        Imprimirtiposdedadosdeelementosdeumarray();
        break;
    case 7:
        Transformarvaloresdeumobjeto();
        break;
    case 8:
        Converterobjetoemarraydestrings();
        break;
    case 9:
        Contarquantosvaloresúnicosexistememumarray();
        break;
    case 10:
        Criarumobjetocomacontagemdecaracteresdeumafrase();
        break;
}

function Listarnomescomforof() {
    const objetoInsano = [1, 2, 3, 4, 5]
    for (let i of objetoInsano) {
        console.log(objetoInsano[i - 1]);
    }
}

function Somarvalorescomforof() {
    const objetoSoma = [1, 2, 3, 4, 5]
    let total = 0;
    for (let i of objetoSoma) {
        total += objetoSoma[i - 1]
    }
    console.log(total)
}

function Exibirpropriedadesdeumobjetocomforin() {
    //pessoa com nome, idade e cidade
    const pessoa = {
        nome: "Eduardo Machado",
        idade: 19,
        cidade: "Votorantim"
    }

    for (let i in pessoa) {
        console.log(i);
        console.log(pessoa[i]);
    }
}

function Contarquantaspropriedadestemumobjeto() {
    const pessoa = {
        nome: "Eduardo Machado",
        idade: 19,
        cidade: "Votorantim"
    }
    let total = 0;
    for (let i in pessoa) {
        total++;
    }
    console.log(total)
}

function Concatenarnomesemumastringcomforof() {
    const nomesInsanos = ["Urubuzinho", "Doca", "Urso"]
    console.log(nomesInsanos.toString());
}

function Imprimirtiposdedadosdeelementosdeumarray() {
    const valoresMistos = [1, true, false, "String"]
    for (let i of valoresMistos) {
        console.log(typeof i);
    }
}

function Transformarvaloresdeumobjeto() {
    let objetoPessoas = {
        pessoa1: {
            nome: "Sementinha do Mal",
            idade: 13
        },
        pessoa2: {
            nome: "UrubuzinhoMataRindo",
            idade: 17
        },
        pessoa3: {
            nome: "yunk vino",
            idade: 21
        }
    }
    for (let i in objetoPessoas) {
        objetoPessoas[i].idade++;
        console.log(objetoPessoas[i]);
    }
}

function Converterobjetoemarraydestrings() {
    const objeto = {
        chave: "valor"
    }
    for (let i in objeto) {
        console.log(i.toString(), ":", objeto[i].toString())
    }
}


function Contarquantosvaloresúnicosexistememumarray() {
    const arraySinistra = [1, 2, 3, 3, 4, 5];
    var meuSet = new Set(arraySinistra);
    let total = 0;
    //console.log(meuSet)
    for (let i of meuSet) {
        total++;
    }
    console.log(total);
}

function Criarumobjetocomacontagemdecaracteresdeumafrase() {
    const objetoTeste = {};
    const frase = "O rato roeu a roupa do rei de Roma";

    for (let caractere of frase.toLowerCase()) {
        if (caractere === " ") continue;

        if (!objetoTeste[caractere]) {
            objetoTeste[caractere] = 0;
        }
        objetoTeste[caractere]++;
    }

    console.log(objetoTeste);
}