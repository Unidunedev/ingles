import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

import { ProvedorSessao } from "./auth/sessao";
import { Cabecalho, Rodape } from "./components/layout";
import { buscarCurso } from "./dados/cursos";
import { Caderno } from "./pages/caderno";
import { ListaDeCursos, PaginaCurso } from "./pages/cursos";
import { Entrar } from "./pages/entrar";
import { Inicio } from "./pages/inicio";
import { LinhaDoTempo } from "./pages/linha-do-tempo";
import { MinhasPalavras } from "./pages/palavras";
import { RaioX } from "./pages/raio-x";

import "./ponte.css";
import "./cores.css";
import "./paginas.css";
import "./components/frase.css";
import "./components/ponte.css";
import "./components/trilho.css";
import "./components/selo.css";

function NaoEncontrada() {
  return (
    <main className="pagina pagina--estreita">
      <div className="env">
        <p className="kicker">404</p>
        <h1>Esse endereço não leva a lugar nenhum</h1>
        <p className="secao-texto">A ponte continua de pé, só não passa por aqui.</p>
        <Link to="/" className="botao">
          Voltar para o começo
        </Link>
      </div>
    </main>
  );
}

const raiz = createRootRoute({
  component: () => (
    <ProvedorSessao>
      <Cabecalho />
      <Outlet />
      <Rodape />
    </ProvedorSessao>
  ),
  notFoundComponent: NaoEncontrada,
});

const rotaInicio = createRoute({ getParentRoute: () => raiz, path: "/", component: Inicio });
const rotaRaioX = createRoute({ getParentRoute: () => raiz, path: "raio-x", component: RaioX });
const rotaTempo = createRoute({
  getParentRoute: () => raiz,
  path: "linha-do-tempo",
  component: LinhaDoTempo,
});
const rotaPalavras = createRoute({
  getParentRoute: () => raiz,
  path: "palavras",
  component: MinhasPalavras,
});
const rotaCaderno = createRoute({
  getParentRoute: () => raiz,
  path: "caderno",
  component: Caderno,
});
const rotaEntrar = createRoute({ getParentRoute: () => raiz, path: "entrar", component: Entrar });
const rotaCursos = createRoute({
  getParentRoute: () => raiz,
  path: "cursos",
  component: ListaDeCursos,
});
const rotaCurso = createRoute({
  getParentRoute: () => raiz,
  path: "cursos/$curso",
  component: function Curso() {
    const { curso } = rotaCurso.useParams();
    return <PaginaCurso curso={buscarCurso(curso)} />;
  },
});

const arvore = raiz.addChildren([
  rotaInicio,
  rotaRaioX,
  rotaTempo,
  rotaPalavras,
  rotaCaderno,
  rotaEntrar,
  rotaCursos,
  rotaCurso,
]);
const router = createRouter({ routeTree: arvore, defaultPreload: "intent" });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
