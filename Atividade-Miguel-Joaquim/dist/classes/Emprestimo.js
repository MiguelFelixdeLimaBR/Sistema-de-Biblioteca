"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Emprestimo = void 0;
class Emprestimo {
    usuario;
    item;
    dataEmprestimo;
    dataPrevistaDevolucao;
    constructor(usuario, item, dataEmprestimo = new Date()) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = dataEmprestimo;
        this.dataPrevistaDevolucao = new Date(dataEmprestimo);
        this.dataPrevistaDevolucao.setDate(this.dataPrevistaDevolucao.getDate() + item.prazoEmprestimoDias());
    }
    getUsuario() {
        return this.usuario;
    }
    getItem() {
        return this.item;
    }
    getDataEmprestimo() {
        return this.dataEmprestimo;
    }
    getDataPrevistaDevolucao() {
        return this.dataPrevistaDevolucao;
    }
}
exports.Emprestimo = Emprestimo;
