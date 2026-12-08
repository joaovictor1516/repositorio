import "./projetos.css";

interface ProjetosInterface {
    habilidades: undefined | string[];
    descricao: undefined | string;
    titulo: undefined | string;
    imagem: undefined | string;
    link: undefined | string;
}

export function Projetos(props: ProjetosInterface){
    return (
        <div>
            <h3 id="titulo">
                {props.titulo}
            </h3>

            <img src={props.imagem} alt={props.titulo} id="imagem"/>

            <p id="descricao">
                {props.descricao}
            </p>

            <a href={props.link} id="link">
                Link para acessar o projeto
            </a>

            {props.habilidades?.map((habilidade) => {
                return(
                    <span id="habilidades">
                        {habilidade}
                    </span>
                )
            })}
        </div>
    )
}