import { Outlet } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col">
        <TopBar />
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Layout;
