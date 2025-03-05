import  { useState, useEffect } from 'react';


const images = [
    {
      src: 'AdOne.png',
      caption: "Behind every masterpiece is the dedication of a tailor.",
    },
    {
      src: 'AdTwo.png',
      caption: "You're not just a tailor; you're a creator of confidence and style.",
    },
    {
      src: 'AdThree.png',
      caption: 'What you create changes lives—one outfit at a time.',
    },
    {
        src: 'AdFour.png',
        caption: 'From patterns to perfection—your journey starts here.',
      },
  ];


function AdSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToNext = () => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    };
  
    const goToPrevious = () => {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
    };
  
    useEffect(() => {
      const autoSlide = setInterval(() => {
        goToNext();
      }, 5000); 
  
      return () => clearInterval(autoSlide); 
    }, []);
  
    return (
      <div className="relative w-full h-full overflow-hidden">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full flex justify-center items-center h-full transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={`/static/images/${image.src}`}
              alt={`Slide ${index + 1}`}
              className="w-4/5 h-4/5 object-cover"
            />
            {index === currentIndex && (
              <div className="absolute bottom-0 text-custom-white font-bold font-playfair   text-center left-1/2 transform -translate-x-1/2 text-white text-lg bg-black bg-opacity-50 px-4 py-2 rounded">
                {image.caption}
              </div>
            )}
          </div>
        ))}
  
        <button
          onClick={goToPrevious}
          className="absolute text-custom-white top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70"
        >
          &#8592;
        </button>
        <button
          onClick={goToNext}
          className="absolute text-custom-white top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70"
        >
          &#8594;
        </button>
      </div>
    );
  };

export default AdSlider;