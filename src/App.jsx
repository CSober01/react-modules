import "./App.css";
import "./components/Button.jsx";
import "./components/FAQ.jsx"
import "./components/Footer.jsx"
import "./components/Header.jsx"
import "./components/MainContent.jsx"
import "./components/ProductSection.jsx"

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
