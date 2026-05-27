"use client";
import { useState, useEffect } from "react";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";

const Slider = () => {
  const imagens = [
    { url: '/FotosSlider/cenouraSlider.jpg'},
    { url: '/FotosSlider/sanduicheSlider.png'},
    { url: '/FotosSlider/pudimSlider.png'},
    { url: '/FotosSlider/noivaSlider.png'},
    { url: '/FotosSlider/sobremesaSlider.png'}
  ];

  const [imagemAtual, setImagemAtual] = useState(0);
  const [mouseHover, setMouseHover] = useState(false);


  useEffect(() => {
    imagens.forEach((img) => {
      const image = new window.Image();
      image.src = img.url;
    });
  }, []);

  useEffect(() => {
    if (mouseHover) return;

    const interval = setInterval(() => {
      setImagemAtual((prev) =>
        prev === imagens.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [mouseHover]);

  const prevSlide = () => {
    setImagemAtual((prev) =>
      prev === 0 ? imagens.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setImagemAtual((prev) =>
      prev === imagens.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="w-full h-full relative overflow-hidden group"
      onMouseEnter={() => setMouseHover(true)}
      onMouseLeave={() => setMouseHover(false)}>
      
      <div className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${imagemAtual *100}%)` }}>
        {imagens.map((img, index) => (
          <div key={index} className="min-w-full h-full">
            <img
              src={img.url}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* SETA ESQUERDA */}
      <div className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 left-2 text-2xl p-2 bg-black/30 text-white rounded-full cursor-pointer">
        <BsChevronCompactLeft onClick={prevSlide} size={30} />
      </div>

      {/* SETA DIREITA */}
      <div className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 right-2 text-2xl p-2 bg-black/30 text-white rounded-full cursor-pointer">
        <BsChevronCompactRight onClick={nextSlide} size={30} />
      </div>
    </div>
  );
};

export default Slider;