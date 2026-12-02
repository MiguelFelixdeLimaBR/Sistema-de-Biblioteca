import { Emprestavel } from "../interfaces/Emprestavel";

export abstract class Item implements Emprestavel {
    private disponivel: boolean;
    private codigo: string;
    private titulo: string;

    constructor(
        disponivel: boolean = true,
        codigo: string,
        titulo: string,
    ) {
        this.disponivel = disponivel;
        this.codigo = codigo;
        this.titulo = titulo;
    }

    estaDisponivel(): boolean {
        return this.disponivel;
    }

    marcarComoEmprestado(): void {
        this.disponivel = false;
    }

    marcarComoDevolvido(): void {
        this.disponivel = true;
    }

    abstract prazoEmprestimoDias(): number;

    getCodigo(): string {
        return this.codigo;
    }

    getTitulo(): string {
        return this.titulo;
    }
}