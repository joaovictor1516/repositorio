import "./habilidades.css";

interface HabilidadesInterface {
    nome: undefined | string;
    imagem: undefined | string;
    nivel: undefined | string;
}

export function Habilidades(props: HabilidadesInterface){
    return(
        <div>
            <h3 id="nome">
                {props.nome}
            </h3>
 
           <img src={props.imagem} alt={`Logo da linguagem ${props.nivel}`} id="imagem"/>

           <p id="nivel">
                {props.nivel}
           </p>
        </div>
    )    
}