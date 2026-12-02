"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
class Usuario {
    matricula;
    nome;
    bloqueado;
    constructor(matricula, nome, bloqueado = false) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado;
    }
    getMatricula() {
        return this.matricula;
    }
    getNome() {
        return this.nome;
    }
    estaBloqueado() {
        return this.bloqueado;
    }
    bloquear() {
        this.bloqueado = true;
    }
    desbloquear() {
        this.bloqueado = false;
    }
}
exports.Usuario = Usuario;
