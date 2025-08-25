'use client';

import { useState, useEffect } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';

type Props = {
  images: string[];
};

export const AutoScrollingimage = ({ images }: Props) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: images.length > 1,
    slides: { perView: 1 },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      instanceRef.current?.next();
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length, instanceRef]);

  return (
    <div className="w-full">
      <div ref={sliderRef} className="keen-slider rounded-lg border">
        {images.map((img, i) => (
          <div className="keen-slider__slide" key={i}>
            <img
              src={
                img ||
                'https://talentclick.com/wp-content/uploads/2021/08/placeholder-image.png'
              }
              onError={(e) =>
                (e.currentTarget.src =
                  'https://talentclick.com/wp-content/uploads/2021/08/placeholder-image.png')
              }
              alt={`Slide ${i}`}
              className="h-80 w-full object-cover"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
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
      )}
    </div>
  );
};
