import { Component, lazy, Suspense, useEffect, type ErrorInfo, type ReactNode } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster as Sonner } from "@/components/ui/sonner";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Index from "./pages/Index";

const Explore = lazy(() => import("./pages/Explore"));
const Learn = lazy(() => import("./pages/Learn"));
const InternshipApply = lazy(() => import("./pages/InternshipApply"));
const DivisionWork = lazy(() => import("./pages/DivisionWork"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const AdminAuth = lazy(() => import("./pages/AdminAuth"));
const AdminCertificates = lazy(() => import("./pages/AdminCertificates"));
const CertificateVerification = lazy(() => import("./pages/CertificateVerification"));
const NotFound = lazy(() => import("./pages/NotFound"));

const RouteLoader = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background px-6 animate-in fade-in duration-300">
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[3px] overflow-hidden bg-brand/15"
    >
      <div className="h-full w-1/2 rounded-full bg-brand-gradient animate-[shimmerProgress_1.2s_ease-in-out_infinite]" />
    </div>
    <div className="relative flex flex-col items-center gap-4">
      <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-border/70 bg-card shadow-[var(--shadow-card)]">
        <span className="font-display text-lg font-extrabold tracking-tight text-gradient">
          DX
        </span>
        <span className="absolute -inset-1 rounded-[1.15rem] border border-brand/25 animate-pulse" />
      </div>
      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-brand animate-ping" />
        Loading DeploriX
      </div>
    </div>
  </div>
);

interface RouteErrorBoundaryState {
  hasError: boolean;
}

class RouteErrorBoundary extends Component<{ children: ReactNode }, RouteErrorBoundaryState> {
  state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    const message = error?.message || "";
    const isChunkError =
      message.includes("Failed to fetch dynamically imported module") ||
      message.includes("Importing a module script failed") ||
      message.includes("ChunkLoadError");

    if (isChunkError && typeof window !== "undefined") {
      const reloadKey = "deplorix_chunk_reload";
      if (!sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, "1");
        window.location.reload();
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background px-6 text-center">
          <div className="max-w-md rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]">
            <p className="font-display text-lg font-bold text-foreground">
              Something went wrong loading this page
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              A new update may have been deployed. Reload to fetch the latest version.
            </p>
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem("deplorix_chunk_reload");
                window.location.reload();
              }}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const RouteScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        try {
          const targetId = decodeURIComponent(hash.slice(1));
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch {
          // Ignore malformed URL hashes rather than crashing route rendering.
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }

    const sectionMap: Record<string, string> = {
      "/about": "solutions",
      "/services": "products",
      "/products": "pricing",
      "/contact": "contact",
      "/internship": "internship",
      "/internships": "internship",
    };

    const targetSection = sectionMap[pathname];
    if (targetSection) {
      const timer = window.setTimeout(() => {
        document.getElementById(targetSection)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const App = () => (
  <MotionConfig reducedMotion="user">
    <SmoothScrollProvider>
      <BrowserRouter>
        <a
          href="#main-content"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <RouteScrollManager />
        <RouteErrorBoundary>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<Index />} />
              <Route path="/services" element={<Index />} />
              <Route path="/products" element={<Index />} />
              <Route path="/contact" element={<Index />} />
              <Route path="/internship" element={<Index />} />
              <Route path="/internships" element={<Index />} />
              <Route path="/internship/apply" element={<InternshipApply />} />
              <Route path="/internships/apply" element={<InternshipApply />} />
              <Route path="/intenship/apply" element={<InternshipApply />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/work/:divisionId" element={<DivisionWork />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/admin/login" element={<AdminAuth />} />
              <Route path="/admin/certificates" element={<AdminCertificates />} />
              <Route path="/verify/:certificateId" element={<CertificateVerification />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
        <Sonner />
      </BrowserRouter>
    </SmoothScrollProvider>
  </MotionConfig>
);

export default App;
