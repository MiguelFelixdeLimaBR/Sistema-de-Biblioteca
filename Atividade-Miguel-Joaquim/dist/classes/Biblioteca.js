"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Biblioteca = void 0;
const Emprestimo_1 = require("./Emprestimo");
const ItemIndisponivelException_1 = require("./exceptions/ItemIndisponivelException");
const ItemNaoEncontradoException_1 = require("./exceptions/ItemNaoEncontradoException");
const UsuarioBloqueadoException_1 = require("./exceptions/UsuarioBloqueadoException");
const UsuarioNaoEncontradoException_1 = require("./exceptions/UsuarioNaoEncontradoException");
class Biblioteca {
    usuarios = [];
    itens = [];
    emprestimos = [];
    cadastrarUsuario(usuario) {
        this.usuarios.push(usuario);
    }
    cadastrarItem(item) {
        this.itens.push(item);
    }
    emprestar(matricula, codigoItem) {
        const usuario = this.usuarios.find((usuarioAtual) => usuarioAtual.getMatricula() === matricula);
        if (!usuario) {
            throw new UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException(matricula);
        }
        const item = this.itens.find((itemAtual) => itemAtual.getCodigo() === codigoItem);
        if (!item) {
            throw new ItemNaoEncontradoException_1.ItemNaoEncontradoException(codigoItem);
        }
        if (usuario.estaBloqueado()) {
            throw new UsuarioBloqueadoException_1.UsuarioBloqueadoException(matricula);
        }
        if (!item.estaDisponivel()) {
            throw new ItemIndisponivelException_1.ItemIndisponivelException(codigoItem);
        }
        item.marcarComoEmprestado();
        const emprestimo = new Emprestimo_1.Emprestimo(usuario, item);
        this.emprestimos.push(emprestimo);
        return emprestimo;
    }
    devolver(codigoItem) {
        const emprestimo = this.emprestimos.find((emprestimoAtual) => emprestimoAtual.getItem().getCodigo() === codigoItem);
        if (!emprestimo) {
            throw new ItemNaoEncontradoException_1.ItemNaoEncontradoException(codigoItem);
        }
        emprestimo.getItem().marcarComoDevolvido();
        this.emprestimos = this.emprestimos.filter((emprestimoAtual) => emprestimoAtual !== emprestimo);
    }
    itensDisponiveis() {
        return this.itens.filter((item) => item.estaDisponivel());
    }
    getEmprestimos() {
        return [...this.emprestimos];
    }
}
exports.Biblioteca = Biblioteca;
