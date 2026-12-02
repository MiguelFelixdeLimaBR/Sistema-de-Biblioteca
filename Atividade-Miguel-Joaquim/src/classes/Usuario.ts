export class Usuario {
    constructor(
        private matricula: string,
        private nome: string,
        private bloqueado: boolean = false,
    ) {}

    getMatricula(): string {
        return this.matricula;
    }

    getNome(): string {
        return this.nome;
    }

    estaBloqueado(): boolean {
        return this.bloqueado;
    }

    bloquear(): void {
        this.bloqueado = true;
    }

    desbloquear(): void {
        this.bloqueado = false;
    }
}