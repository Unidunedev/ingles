import { StrictMode, Suspense, lazy } from "react";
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
import { Inicio } from "./pages/inicio";

/**
 * As telas de dentro chegam em arquivos próprios, carregados na hora em que a
 * pessoa vai para elas.
 *
 * O motivo é concreto: quem abre o site no 4G baixa só a primeira tela, e não
 * o site inteiro. A home fica com o essencial; o conjugador, o caderno e as
 * palavras chegam quando forem usados. O TanStack Router já baixa a próxima
 * tela ao passar o dedo no link, então na prática ninguém espera.
 */
const Caderno = lazy(() => import("./pages/caderno").then((m) => ({ default: m.Caderno })));
const ListaDeCursos = lazy(() =>
  import("./pages/cursos").then((m) => ({ default: m.ListaDeCursos })),
);
const PaginaCurso = lazy(() => import("./pages/cursos").then((m) => ({ default: m.PaginaCurso })));
const Entrar = lazy(() => import("./pages/entrar").then((m) => ({ default: m.Entrar })));
const LinhaDoTempo = lazy(() =>
  import("./pages/linha-do-tempo").then((m) => ({ default: m.LinhaDoTempo })),
);
const MinhasPalavras = lazy(() =>
  import("./pages/palavras").then((m) => ({ default: m.MinhasPalavras })),
);
const RaioX = lazy(() => import("./pages/raio-x").then((m) => ({ default: m.RaioX })));
const PaginaAula = lazy(() => import("./pages/aula").then((m) => ({ default: m.PaginaAula })));

/** O que aparece no segundo em que a tela está chegando. */
function Carregando() {
  return (
    <main className="pagina">
      <div className="env">
        <p className="carregando" role="status">
          um instante…
        </p>
      </div>
    </main>
  );
}

import "./ponte.css";
import "./cores.css";
import "./paginas.css";
import "./components/frase.css";
import "./components/ponte.css";
import "./components/trilho.css";
import "./components/selo.css";
import "./components/blocos.css";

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
      <div id="conteudo">
        <Suspense fallback={<Carregando />}>
          <Outlet />
        </Suspense>
      </div>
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

const rotaAula = createRoute({
  getParentRoute: () => raiz,
  path: "cursos/$curso/$aula",
  component: function Aula() {
    const { curso, aula } = rotaAula.useParams();
    return <PaginaAula cursoId={curso} aulaId={aula} />;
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
  rotaAula,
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
