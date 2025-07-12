'use client';

import { useState } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';

type Props = {
  images: string[];
};

export const AutoScrollingimage = ({ images }: Props) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    slides: { perView: 1 },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created(slider) {
      setInterval(() => {
        slider.next();
      }, 3000);
    },
  });

  return (
    <div className="w-full">
      <div ref={sliderRef} className="keen-slider rounded-lg border">
        {images.map((img, i) => (
          <div className="keen-slider__slide" key={i}>
            <img
              src={img}
              alt={`Slide ${i}`}
              className="max-h-[300px] w-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-center space-x-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => instanceRef.current?.moveToIdx(idx)}
            className={`h-2 w-2 rounded-full ${
              idx === currentSlide ? 'bg-black' : 'bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
