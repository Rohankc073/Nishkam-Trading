import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./admin/AdminLayout";
import Login from "./admin/Login";
import NewsForm from "./admin/NewsForm";
import NewsList from "./admin/NewsList";
import PromotionForm from "./admin/PromotionForm";
import PromotionsList from "./admin/PromotionsList";
import PublicLayout from "./components/PublicLayout";
import ScrollToTop from "./components/ScrollToTop";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Contact from "./pages/Contact";
import FreeLearning from "./pages/FreeLearning";
import Home from "./pages/Home";
import News from "./pages/News";
import NewsPost from "./pages/NewsPost";
import Offers from "./pages/Offers";
import OurAlgo from "./pages/OurAlgo";
import SubIB from "./pages/SubIB";
function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div
        style={{
          padding: 32,
          color: "#8A8880",
          background: "#000",
          minHeight: "100vh",
        }}
      >
        Loading…
      </div>
    );
  }
  return user ? children : <Navigate to="/admin/login" replace />;
}

function Stub({ title }) {
  return (
    <div
      style={{
        maxWidth: 1160,
        margin: "0 auto",
        padding: "120px clamp(20px,4vw,48px)",
      }}
    >
      <p
        style={{
          fontFamily: "'IBM Plex Mono',monospace",
          fontSize: 10,
          letterSpacing: ".22em",
          textTransform: "uppercase",
          color: "#D4A843",
          margin: "0 0 14px",
        }}
      >
        Coming soon
      </p>
      <h1
        style={{
          fontFamily: "'DM Sans',sans-serif",
          fontSize: "clamp(2rem,4vw,3rem)",
          fontWeight: 500,
          letterSpacing: "-.02em",
          margin: 0,
          color: "#F2F0EA",
        }}
      >
        {title}
      </h1>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/admin/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <Protected>
                <AdminLayout />
              </Protected>
            }
          >
            <Route index element={<Navigate to="news" replace />} />
            <Route path="news" element={<NewsList />} />
            <Route path="news/new" element={<NewsForm />} />
            <Route path="news/:id" element={<NewsForm />} />
            <Route path="promotions" element={<PromotionsList />} />
            <Route path="promotions/new" element={<PromotionForm />} />
            <Route path="promotions/:id" element={<PromotionForm />} />
          </Route>

          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/free-learning" element={<FreeLearning />} />
            <Route path="/our-algo" element={<OurAlgo />} />
            <Route path="/sub-ib" element={<SubIB />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="*" element={<Stub title="Page not found" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
