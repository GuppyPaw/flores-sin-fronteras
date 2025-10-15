import { useEffect, useState } from "react";
import './Carousel.css'; 

const Carousel = ({images}) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    useEffect(() => {
        const wait = setInterval(() => {nextSlide()}, 5000);
        return () => clearInterval(wait);
    })

    if (!images || images.length === 0) {
        return <p>No hay imágenes para mostrar.</p>;
    }

    return (
        <div className="carousel">
            <div className="carousel-container">
                <div 
                    className="carousel-content"
                    style={{ 
                        transform: `translateX(-${currentIndex * 100}%)`,
                        width: `${images.length * 100}%`
                    }}
                >
                    {images.map((img, index) => (
                        <div key={index} className="carousel-slide">
                            <img src={img} alt={`Image ${index+1}`}/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default Carousel;