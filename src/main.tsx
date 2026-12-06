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
import { buscarPilar } from "./dados/pilares";
import { Entrar } from "./pages/entrar";
import { Inicio } from "./pages/inicio";
import { ListaDePilares, PaginaPilar } from "./pages/pilares";
import { RaioX } from "./pages/raio-x";

import "./ponte.css";
import "./cores.css";
import "./paginas.css";
import "./components/frase.css";
import "./components/ponte.css";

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
const rotaEntrar = createRoute({ getParentRoute: () => raiz, path: "entrar", component: Entrar });
const rotaPilares = createRoute({
  getParentRoute: () => raiz,
  path: "pilares",
  component: ListaDePilares,
});
const rotaPilar = createRoute({
  getParentRoute: () => raiz,
  path: "pilares/$pilar",
  component: function Pilar() {
    const { pilar } = rotaPilar.useParams();
    return <PaginaPilar pilar={buscarPilar(pilar)} />;
  },
});

const arvore = raiz.addChildren([rotaInicio, rotaRaioX, rotaEntrar, rotaPilares, rotaPilar]);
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
