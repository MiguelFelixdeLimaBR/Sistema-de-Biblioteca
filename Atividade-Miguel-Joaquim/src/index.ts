import { Biblioteca } from "./classes/Biblioteca";
import DVD from "./classes/Dvd";
import Equipamento from "./classes/Equipamento";
import Livro from "./classes/Livro";
import Periodico from "./classes/Periodico";
import { Usuario } from "./classes/Usuario";
import { ItemIndisponivelException } from "./classes/exceptions/ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./classes/exceptions/UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./classes/exceptions/ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./classes/exceptions/UsuarioNaoEncontradoException";

const biblioteca = new Biblioteca();

biblioteca.cadastrarUsuario(new Usuario("2024-001", "Ana Souza"));
biblioteca.cadastrarUsuario(new Usuario("2024-002", "Bruno Lima"));
biblioteca.cadastrarUsuario(new Usuario("2024-003", "Carla Dias", true));

biblioteca.cadastrarItem(new Livro("LIV-001", "Dom Casmurro"));
biblioteca.cadastrarItem(new Livro("LIV-002", "O Cortiço"));
biblioteca.cadastrarItem(new Periodico("PER-001", "Ciência Hoje"));
biblioteca.cadastrarItem(new Periodico("PER-002", "Pesquisa Fapesp"));
biblioteca.cadastrarItem(new DVD("DVD-001", "Planeta Terra"));
biblioteca.cadastrarItem(new DVD("DVD-002", "Documentário Amazônia"));
biblioteca.cadastrarItem(new Equipamento("EQP-001", "Calculadora Científica"));
biblioteca.cadastrarItem(new Equipamento("EQP-002", "Projetor"));

console.log("Cenário de teste da biblioteca");

try {
    const emprestimo1 = biblioteca.emprestar("2024-001", "LIV-001");
    console.log(
        `Empréstimo realizado: ${emprestimo1.getItem().getTitulo()} para ${emprestimo1.getUsuario().getNome()}`,
    );

    const emprestimo2 = biblioteca.emprestar("2024-002", "DVD-001");
    console.log(
        `Empréstimo realizado: ${emprestimo2.getItem().getTitulo()} para ${emprestimo2.getUsuario().getNome()}`,
    );

    const emprestimo3 = biblioteca.emprestar("2024-001", "PER-001");
    console.log(
        `Empréstimo realizado: ${emprestimo3.getItem().getTitulo()} para ${emprestimo3.getUsuario().getNome()}`,
    );

    biblioteca.emprestar("2024-001", "LIV-001");
} catch (erro) {
    if (erro instanceof ItemIndisponivelException) {
        console.log(erro.message);
    }
}

try {
    biblioteca.emprestar("2024-999", "LIV-002");
} catch (erro) {
    if (erro instanceof UsuarioNaoEncontradoException) {
        console.log(erro.message);
    }
}

try {
    biblioteca.emprestar("2024-003", "EQP-001");
} catch (erro) {
    if (erro instanceof UsuarioBloqueadoException) {
        console.log(erro.message);
    }
}

try {
    biblioteca.emprestar("2024-002", "LIV-999");
} catch (erro) {
    if (erro instanceof ItemNaoEncontradoException) {
        console.log(erro.message);
    }
}

biblioteca.devolver("LIV-001");
console.log("Devolução realizada: LIV-001");
biblioteca.devolver("DVD-001");
console.log("Devolução realizada: DVD-001");

console.log("Itens disponíveis:");
for (const item of biblioteca.itensDisponiveis()) {
    console.log(`${item.getCodigo()} - ${item.getTitulo()}`);
}