import { Component } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { SmoothScroll, ScrollToTop } from "./components/SmoothScroll";
import { EnquiryProvider } from "./components/EnquiryContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { EnquiryModal } from "./components/EnquiryModal";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import Story from "./pages/Story";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Farm from "./pages/Farm";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(error) {
        console.error(error);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-cream px-6 text-center">
                    <div>
                        <p className="font-serif text-4xl text-forest">
                            Something went wrong.
                        </p>
                        <a
                            href="/"
                            className="mt-6 inline-block rounded-full bg-forest px-8 py-4 font-sans text-sm text-cream"
                        >
                            Back to Origin.farm
                        </a>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

const Shell = () => (
    <>
        <ScrollToTop />
        <Header />
        <main>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/story" element={<Story />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:slug" element={<ProductDetail />} />
                <Route path="/farm" element={<Farm />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </main>
        <Footer />
        <EnquiryModal />
        <WhatsAppFloat />
    </>
);

export default function App() {
    return (
        <ErrorBoundary>
            <BrowserRouter>
                <SmoothScroll />
                <EnquiryProvider>
                    <Shell />
                    <Toaster
                        position="bottom-center"
                        toastOptions={{
                            style: {
                                background: "#2f3e28",
                                color: "#faf5e9",
                                border: "1px solid rgba(201,174,125,0.45)",
                                fontFamily: "Inter, sans-serif",
                            },
                        }}
                    />
                </EnquiryProvider>
            </BrowserRouter>
        </ErrorBoundary>
    );
}
