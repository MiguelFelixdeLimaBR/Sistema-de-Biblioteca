import { Item } from "./Item";
import { Usuario } from "./Usuario";

export class Emprestimo {
    private dataEmprestimo: Date;
    private dataPrevistaDevolucao: Date;

    constructor(
        private usuario: Usuario,
        private item: Item,
        dataEmprestimo: Date = new Date(),
    ) {
        this.dataEmprestimo = dataEmprestimo;
        this.dataPrevistaDevolucao = new Date(dataEmprestimo);
        this.dataPrevistaDevolucao.setDate(
            this.dataPrevistaDevolucao.getDate() + item.prazoEmprestimoDias(),
        );
    }

    getUsuario(): Usuario {
        return this.usuario;
    }

    getItem(): Item {
        return this.item;
    }

    getDataEmprestimo(): Date {
        return this.dataEmprestimo;
    }

    getDataPrevistaDevolucao(): Date {
        return this.dataPrevistaDevolucao;
    }
}
