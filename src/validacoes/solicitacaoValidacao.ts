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