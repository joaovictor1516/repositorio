import { Habilidades } from "./components/habilidades";
import listaHabilidades from "./habilidades.json";
import { Projetos } from "./components/projetos";
import listaProjetos from "./projetos.json";

import './App.css';

export function App() {
  return (
    <>
      <section>
        <a href="#sobre_mim" className="">Sobre mim</a>
        <a href="#minhas_habilidades" className="">Minhas habilidades</a>
        <a href="#meus_projetos" className="">Meus projetos</a>
      </section>

      <section id="sobre_mim">
        <h2 className="">
          Sobre mim
        </h2>

      </section>

      <section id="minhas_habilidades">
        <h2 className="">
          Minhas habilidades
        </h2>

        {
          listaHabilidades.habilidades.map((habilidade) => {
            return <Habilidades nome={habilidade.nome} nivel={habilidade.nivel} imagem={habilidade.imagem} />
          })
        }

      </section>

      <section id="meus_projetos">
        <h2 className="">
          Meus projetos
        </h2>

        {
          listaProjetos.projetos.map((projeto) => {
            return <Projetos titulo={projeto.titulo} descricao={projeto.descricao} habilidades={projeto.habilidades} imagem={projeto.imagem} link={projeto.linnk} />
          })
        }
        
      </section>
    </>
  )
}