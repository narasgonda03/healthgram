'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const options = ['Following', 'My Activities'];

const MidContent = () => {
  const [selected, setSelected] = useState<string>('Following');
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="relative ml-80 mt-0 w-56">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-md border border-gray-400 px-4 py-2"
      >
        {selected}
        <ChevronDown className="h-4 w-4" />
      </button>

      {isOpen && (
        <ul className="absolute z-10 mt-1 w-full rounded-md border bg-white shadow">
          {options.map((option) => (
            <li
              key={option}
              className={`flex cursor-pointer justify-between px-4 py-2 hover:bg-gray-100 ${
                selected === option ? 'bg-gray-100' : 'hover:text-blue-600'
              } }`}
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
            >
              {option}
              {selected === option && <span className="text-xl">✓</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MidContent;
