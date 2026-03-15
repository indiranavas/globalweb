import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import AboutSection from "./components/Seccion/AboutSection";
import ProductsSection from "./components/Producto/ProductsSection";
import DeliverySection from "./components/Delivery/DeliverySection";
import HeroVideo from "./components/HeroVideo/HeroVideo";
import Carousel from "./components/Carousel/Carousel";
import Footer from "./components/Footer/Footer";
import Fondo from "./assets/Fondo.jpeg";

function App() {


    return (
        <div>
            <Navbar />
            <Hero />
            <AboutSection />
            <ProductsSection />
            <DeliverySection />
            <HeroVideo />
            <Carousel />
            <Footer />
        </div>
    );
}

export default App;
