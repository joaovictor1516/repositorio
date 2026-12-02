interface HabilidadesInterface {
    nome: undefined | string;
    imagem: undefined | string;
    nivel: undefined | string;
}

export function Habilidades(props: HabilidadesInterface){
    return(
        <>
            <span id="nome">
                {props.nome}
            </span>
 
           <img src={props.imagem} alt={`Logo da linguagem ${props.nivel}`} id="imagem"/>

           <p id="nivel">
                {props.nivel}
           </p>
        </>
    )    
}