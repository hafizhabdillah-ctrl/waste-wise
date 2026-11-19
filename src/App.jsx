import { useEffect, useState } from "react";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import FeaturesPage from "./pages/FeaturesPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import { Header, pages } from "./components/navigation.jsx";
import { SiteFooter } from "./components/SiteFooter.jsx";
import { LanguageProvider } from "./i18n.jsx";

function currentPage() {
  const page = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  return pages.includes(page) ? page : "home";
}

export default function App() {
  const [page, setPage] = useState(currentPage);

  useEffect(() => {
    const updatePage = () => setPage(currentPage());
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen overflow-x-clip bg-white">
        <Header page={page} />
        {page === "features" ? (
          <FeaturesPage />
        ) : page === "about" ? (
          <AboutPage />
        ) : page === "contact" ? (
          <ContactPage />
        ) : (
          <HomePage />
        )}
        <SiteFooter />
      </div>
    </LanguageProvider>
  );
}
