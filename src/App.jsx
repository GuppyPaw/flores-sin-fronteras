import './App.css'
import AppBar from './components/AppBar/AppBar'
import Carousel from './components/Carousel/Carousel';
import Footer from './components/Footer/Footer';

const modules = import.meta.glob('./assets/carousel-images/*.{png,jpg,jpeg,webp}', { eager: true, as: 'url' });
const imagesPaths = Object.values(modules);

function App() {
  return (
    <>
      <AppBar/>
      <Carousel images={imagesPaths}/>
      <Footer />
    </>
  )
}

export default App
