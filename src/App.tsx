import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import LoadingScreen from "./components/layout/LoadingScreen";
import RouteMetadata from "./components/utils/RouteMetadata";
import ScrollToTop from "./components/utils/ScrollToTop";
import { Home, NotFound } from "./pages";

const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const AboutMe = lazy(() => import("./pages/AboutMe"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));

// O layout compartilhado permanece montado quando Routes troca apenas o conteúdo da página.
export default function App() {
  return (
    <BrowserRouter>
      <LoadingScreen />
      {/* Efeitos de navegação */}
      <ScrollToTop />
      <RouteMetadata />
      {/* Notificações */}
      <Toaster position="bottom-center" richColors />
      {/* Layout e rotas */}
      <a className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:p-3" href="#conteudo">Ir para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Suspense><AboutMe /></Suspense>} />
          <Route path="/projetos" element={<Suspense><Projects /></Suspense>} />
          <Route path="/projetos/:id" element={<Suspense><ProjectDetails /></Suspense>} />
          <Route path="/servicos" element={<Suspense><Services /></Suspense>} />
          <Route path="/contato" element={<Suspense><Contact /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
