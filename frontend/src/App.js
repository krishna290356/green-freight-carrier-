import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from './components/ui/sonner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import GFCPackersPage from './pages/GFCPackersPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
// SEO Optimized Service Pages
import PackersMoverYeshwantpurPage from './pages/PackersMoverYeshwantpurPage';
import TruckTransportBangalorePage from './pages/TruckTransportBangalorePage';
import BikeTransportBangalorePage from './pages/BikeTransportBangalorePage';
import CarTransportBangalorePage from './pages/CarTransportBangalorePage';
import GoodsTransportBangalorePage from './pages/GoodsTransportBangalorePage';
// State Route Pages
import BangaloreToDelhiPage from './pages/BangaloreToDelhiPage';
import {
  BangaloreToMumbaiPage,
  BangaloreToChennaiPage,
  BangaloreToHyderabadPage,
  BangaloreToPunePage,
  BangaloreToKolkataPage,
  BangaloreToKeralaPage,
  BangaloreToRajasthanPage,
  BangaloreToGujaratPage,
  BangaloreToUttarPradeshPage,
  BangaloreToMadhyaPradeshPage,
  BangaloreToPunjabPage,
  BangaloreToHaryanaPage,
  BangaloreToGoaPage,
  BangaloreToOdishaPage,
  BangaloreToAndhraPradeshPage,
  BangaloreToBiharPage,
  BangaloreToJharkhandPage,
  BangaloreToUttarakhandPage,
  BangaloreToChattisgarhPage
} from './pages/StatePages';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/gfc-packers" element={<GFCPackersPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-conditions" element={<TermsConditionsPage />} />
            {/* SEO Optimized Service Pages */}
            <Route path="/packers-movers-yeshwantpur" element={<PackersMoverYeshwantpurPage />} />
            <Route path="/truck-transport-bangalore" element={<TruckTransportBangalorePage />} />
            <Route path="/bike-transport-bangalore" element={<BikeTransportBangalorePage />} />
            <Route path="/car-transport-bangalore" element={<CarTransportBangalorePage />} />
            <Route path="/goods-transport-bangalore" element={<GoodsTransportBangalorePage />} />
            {/* State Transport Routes */}
            <Route path="/bangalore-to-delhi-transport" element={<BangaloreToDelhiPage />} />
            <Route path="/bangalore-to-mumbai-transport" element={<BangaloreToMumbaiPage />} />
            <Route path="/bangalore-to-chennai-transport" element={<BangaloreToChennaiPage />} />
            <Route path="/bangalore-to-hyderabad-transport" element={<BangaloreToHyderabadPage />} />
            <Route path="/bangalore-to-pune-transport" element={<BangaloreToPunePage />} />
            <Route path="/bangalore-to-kolkata-transport" element={<BangaloreToKolkataPage />} />
            <Route path="/bangalore-to-kerala-transport" element={<BangaloreToKeralaPage />} />
            <Route path="/bangalore-to-rajasthan-transport" element={<BangaloreToRajasthanPage />} />
            <Route path="/bangalore-to-gujarat-transport" element={<BangaloreToGujaratPage />} />
            <Route path="/bangalore-to-uttar-pradesh-transport" element={<BangaloreToUttarPradeshPage />} />
            <Route path="/bangalore-to-madhya-pradesh-transport" element={<BangaloreToMadhyaPradeshPage />} />
            <Route path="/bangalore-to-punjab-transport" element={<BangaloreToPunjabPage />} />
            <Route path="/bangalore-to-haryana-transport" element={<BangaloreToHaryanaPage />} />
            <Route path="/bangalore-to-goa-transport" element={<BangaloreToGoaPage />} />
            <Route path="/bangalore-to-odisha-transport" element={<BangaloreToOdishaPage />} />
            <Route path="/bangalore-to-andhra-pradesh-transport" element={<BangaloreToAndhraPradeshPage />} />
            <Route path="/bangalore-to-bihar-transport" element={<BangaloreToBiharPage />} />
            <Route path="/bangalore-to-jharkhand-transport" element={<BangaloreToJharkhandPage />} />
            <Route path="/bangalore-to-uttarakhand-transport" element={<BangaloreToUttarakhandPage />} />
            <Route path="/bangalore-to-chhattisgarh-transport" element={<BangaloreToChattisgarhPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
        <Toaster position="top-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
