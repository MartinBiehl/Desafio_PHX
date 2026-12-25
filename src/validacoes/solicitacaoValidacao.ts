const PRIORIDADES = ["low", "medium", "high"];

function textoInvalido(valor: unknown): boolean{
    return typeof valor!=="string" ||  valor.trim() === "";
    }

export function validarCriacao(dados: Record<string, unknown> | undefined): string | null{
    if (!dados){
        return "Os dados da solicitação nao estão em JSON.";
    }

    if(textoInvalido(dados.title)) {
        return "O campo title é obrigatório e não pode ser vazio";
    }

    if(textoInvalido(dados.description)) {
        return "O campo description é obrigatório e não pode ser vazio";
    }

    if(textoInvalido(dados.requester)) {
        return "O campo requester é obrigatório e não pode ser vazio";
    }

    if( typeof dados.priority !== "string" || !PRIORIDADES.includes(dados.priority)){
        return "O campo priority é obrigatório e deve ser low, medium ou high";

    }


    return null;
}

const STATUS = ["open", "in_progress", "completed"];
const CAMPOS_ALTERAVEIS = ["title", "description", "requester", "priority", "status"];

export function validarAlteracao(dados : Record<string, unknown> | undefined): string | null {
    if(!dados || Object.keys(dados).length === 0){
        return "Envie pelo menos um campo para alterar.";

    }

    for (const campo of Object.keys(dados)) {
        if (!CAMPOS_ALTERAVEIS.includes(campo)) {
            return `O campo ${campo} não pode ser alterado`;
        }
    }

    if (dados.title !== undefined && textoInvalido(dados.title)) {
        return "O campo title não pode ser vazio";
    }

    if (dados.description !== undefined && textoInvalido(dados.description)) {
        return "O campo descrição não pode ser vazio";
    }

    if (dados.requester !== undefined && textoInvalido(dados.requester)) {
        return "O campo requester não pode ser vazio";
    }

    if (dados.priority !== undefined && (typeof dados.priority !== "string" || !PRIORIDADES.includes(dados.priority))) {
    return "O campo priority deve ser low, medium ou high";
}

    if (dados.status !== undefined && (typeof dados.status !== "string" || !STATUS.includes(dados.status))) {
    return "O campo status deve ser open, in_progress, ou completed";
}

    return null
}