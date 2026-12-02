import { Emprestimo } from "./Emprestimo";
import { Item } from "./Item";
import { Usuario } from "./Usuario";
import { ItemIndisponivelException } from "./exceptions/ItemIndisponivelException";
import { ItemNaoEncontradoException } from "./exceptions/ItemNaoEncontradoException";
import { UsuarioBloqueadoException } from "./exceptions/UsuarioBloqueadoException";
import { UsuarioNaoEncontradoException } from "./exceptions/UsuarioNaoEncontradoException";

export class Biblioteca {
    private usuarios: Usuario[] = [];
    private itens: Item[] = [];
    private emprestimos: Emprestimo[] = [];

    cadastrarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    cadastrarItem(item: Item): void {
        this.itens.push(item);
    }

    emprestar(matricula: string, codigoItem: string): Emprestimo {
        const usuario = this.usuarios.find(
            (usuarioAtual) => usuarioAtual.getMatricula() === matricula,
        );
        if (!usuario) {
            throw new UsuarioNaoEncontradoException(matricula);
        }

        const item = this.itens.find(
            (itemAtual) => itemAtual.getCodigo() === codigoItem,
        );
        if (!item) {
            throw new ItemNaoEncontradoException(codigoItem);
        }

        if (usuario.estaBloqueado()) {
            throw new UsuarioBloqueadoException(matricula);
        }

        if (!item.estaDisponivel()) {
            throw new ItemIndisponivelException(codigoItem);
        }

        item.marcarComoEmprestado();
        const emprestimo = new Emprestimo(usuario, item);
        this.emprestimos.push(emprestimo);
        return emprestimo;
    }

    devolver(codigoItem: string): void {
        const emprestimo = this.emprestimos.find(
            (emprestimoAtual) => emprestimoAtual.getItem().getCodigo() === codigoItem,
        );
        if (!emprestimo) {
            throw new ItemNaoEncontradoException(codigoItem);
        }

        emprestimo.getItem().marcarComoDevolvido();
        this.emprestimos = this.emprestimos.filter(
            (emprestimoAtual) => emprestimoAtual !== emprestimo,
        );
    }

    itensDisponiveis(): Item[] {
        return this.itens.filter((item) => item.estaDisponivel());
    }

    getEmprestimos(): Emprestimo[] {
        return [...this.emprestimos];
    }
}