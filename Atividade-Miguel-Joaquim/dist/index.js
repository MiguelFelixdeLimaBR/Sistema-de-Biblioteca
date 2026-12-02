"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Biblioteca_1 = require("./classes/Biblioteca");
const Dvd_1 = __importDefault(require("./classes/Dvd"));
const Equipamento_1 = __importDefault(require("./classes/Equipamento"));
const Livro_1 = __importDefault(require("./classes/Livro"));
const Periodico_1 = __importDefault(require("./classes/Periodico"));
const Usuario_1 = require("./classes/Usuario");
const ItemIndisponivelException_1 = require("./classes/exceptions/ItemIndisponivelException");
const UsuarioBloqueadoException_1 = require("./classes/exceptions/UsuarioBloqueadoException");
const ItemNaoEncontradoException_1 = require("./classes/exceptions/ItemNaoEncontradoException");
const UsuarioNaoEncontradoException_1 = require("./classes/exceptions/UsuarioNaoEncontradoException");
const biblioteca = new Biblioteca_1.Biblioteca();
biblioteca.cadastrarUsuario(new Usuario_1.Usuario("2024-001", "Ana Souza"));
biblioteca.cadastrarUsuario(new Usuario_1.Usuario("2024-002", "Bruno Lima"));
biblioteca.cadastrarUsuario(new Usuario_1.Usuario("2024-003", "Carla Dias", true));
biblioteca.cadastrarItem(new Livro_1.default("LIV-001", "Dom Casmurro"));
biblioteca.cadastrarItem(new Livro_1.default("LIV-002", "O Cortiço"));
biblioteca.cadastrarItem(new Periodico_1.default("PER-001", "Ciência Hoje"));
biblioteca.cadastrarItem(new Periodico_1.default("PER-002", "Pesquisa Fapesp"));
biblioteca.cadastrarItem(new Dvd_1.default("DVD-001", "Planeta Terra"));
biblioteca.cadastrarItem(new Dvd_1.default("DVD-002", "Documentário Amazônia"));
biblioteca.cadastrarItem(new Equipamento_1.default("EQP-001", "Calculadora Científica"));
biblioteca.cadastrarItem(new Equipamento_1.default("EQP-002", "Projetor"));
console.log("Cenário de teste da biblioteca");
try {
    const emprestimo1 = biblioteca.emprestar("2024-001", "LIV-001");
    console.log(`Empréstimo realizado: ${emprestimo1.getItem().getTitulo()} para ${emprestimo1.getUsuario().getNome()}`);
    const emprestimo2 = biblioteca.emprestar("2024-002", "DVD-001");
    console.log(`Empréstimo realizado: ${emprestimo2.getItem().getTitulo()} para ${emprestimo2.getUsuario().getNome()}`);
    const emprestimo3 = biblioteca.emprestar("2024-001", "PER-001");
    console.log(`Empréstimo realizado: ${emprestimo3.getItem().getTitulo()} para ${emprestimo3.getUsuario().getNome()}`);
    biblioteca.emprestar("2024-001", "LIV-001");
}
catch (erro) {
    if (erro instanceof ItemIndisponivelException_1.ItemIndisponivelException) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("2024-999", "LIV-002");
}
catch (erro) {
    if (erro instanceof UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("2024-003", "EQP-001");
}
catch (erro) {
    if (erro instanceof UsuarioBloqueadoException_1.UsuarioBloqueadoException) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("2024-002", "LIV-999");
}
catch (erro) {
    if (erro instanceof ItemNaoEncontradoException_1.ItemNaoEncontradoException) {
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
