import Navbar from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import VerifiedPopulationMetrics from "../../components/Population_comp/Verified/Final.jsx";
import Overview from "../../components/Population_comp/Overview.jsx";

export default function PopulationMetricsPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      <Overview />
      {/* The main dashboard component */}
      <VerifiedPopulationMetrics />
      <Footer />
    </main>
  );
}