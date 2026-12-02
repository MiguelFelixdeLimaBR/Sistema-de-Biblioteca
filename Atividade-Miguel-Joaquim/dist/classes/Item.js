"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Item = void 0;
class Item {
    disponivel;
    codigo;
    titulo;
    constructor(disponivel = true, codigo, titulo) {
        this.disponivel = disponivel;
        this.codigo = codigo;
        this.titulo = titulo;
    }
    estaDisponivel() {
        return this.disponivel;
    }
    marcarComoEmprestado() {
        this.disponivel = false;
    }
    marcarComoDevolvido() {
        this.disponivel = true;
    }
    getCodigo() {
        return this.codigo;
    }
    getTitulo() {
        return this.titulo;
    }
}
exports.Item = Item;
