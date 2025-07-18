'use client';

import { useState } from 'react';
import React from 'react';
export default function CreatePostCard() {
  const [form, setForm] = useState({
    distance: '',
    distanceUnit: 'kilometers',
    elevation: '',
    elevationUnit: 'meters',
    duration: { hr: '01', min: '00', sec: '00' },
    sport: 'Run',
    date: '',
    time: '',
    title: '',
    description: '',
    typeOfRun: '',
    tags: { commute: false, treadmill: false },
    shoes: '',
    notes: '',
    perceivedEffort: 0,
    hiddenDetails: {
      startTime: false,
      calories: false,
      pace: false,
    },
    privacy: 'everyone',
  });

  type TagOption = {
    id: string;
    label: string;
  };
  const tags: TagOption[] = [
    { id: 'commute', label: 'Commute' },
    { id: 'treadmill', label: 'Treadmill' },
  ];

  // eslint-disable-next-line no-undef
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === 'hr' || name === 'min' || name === 'sec') {
      setForm((prev) => ({
        ...prev,
        duration: {
          ...prev.duration,
          [name]: value,
        },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const [date, setDate] = useState('2025-07-17');
  const [time, setTime] = useState('21:50');
  const [duration, setDuration] = useState({ hr: '01', min: '00', sec: '00' });
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  return (
    <div className="w-4/5 mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Upload Post</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
        <div>
          <label className="block text-sm font-medium py-1">Distance</label>
          <div className="flex flex-auto ">
            <input
              type="text"
              name="distance"
              value={form.distance}
              onChange={handleChange}
              className="border rounded-l px-3 py-2"
            />
            <select
              name="distanceUnit"
              value={form.distanceUnit}
              onChange={handleChange}
              className="border border-l-0 rounded-r px-2 py-2"
            >
              <option>kilometers</option>
              <option>miles</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium py-1">Duration</label>
          <div className="flex border border-gray-300 text-center">
            <div className="flex items-center border-r border-gray-300 px-3 py-2">
              <input
                type="text"
                value={duration.hr}
                onChange={(e) =>
                  setDuration({ ...duration, hr: e.target.value })
                }
                className="w-full text-center outline-none"
                placeholder="00"
              />
              <span className="text-sm text-gray-400 ml-1">hr</span>
            </div>
            <div className="flex items-center border-r border-gray-300 px-3 py-2">
              <input
                type="text"
                value={duration.min}
                onChange={(e) =>
                  setDuration({ ...duration, min: e.target.value })
                }
                className="w-full text-center outline-none"
                placeholder="00"
              />
              <span className="text-sm text-gray-400">min</span>
            </div>
            <div className="flex items-center px-3 py-2 ">
              <input
                type="text"
                value={duration.sec}
                onChange={(e) =>
                  setDuration({ ...duration, sec: e.target.value })
                }
                className="w-full text-center outline-none"
                placeholder="00"
              />
              <span className="text-sm text-gray-400 ml-1">s</span>
            </div>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium px-4 py-1">
            Elevation
          </label>
          <div className="flex flex-auto px-4">
            <input
              type="text"
              name="elevation"
              value={form.elevation}
              onChange={handleChange}
              className="border rounded-l px-4 py-2 "
            />
            <select
              name="elevationUnit"
              value={form.elevationUnit}
              onChange={handleChange}
              className="border border-l-0 rounded-r px-4 py-2"
            >
              <option>meters</option>
              <option>feet</option>
            </select>
          </div>
        </div>
      </div>
      <hr className="my-6 bg-black" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-4">
        <div>
          <label className="block text-sm font-medium">Sport</label>
          <select
            name="sport"
            value={form.sport}
            onChange={handleChange}
            className="border rounded px-1 py-2 w-full"
          >
            <option>Run</option>
            <option>Ride</option>
            <option>Walk</option>
          </select>
        </div>

        <div className="">
          <label className="block text-sm font-medium">Date & Time</label>
          <div className="flex border border-gray-300 overflow-hidden w-fit">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="px-1 py-1 border-r border-gray-300 outline-none"
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="px-1 py-1 outline-none"
            />
          </div>
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium">Title</label>
        <div className="grid md:grid-cols-2 ">
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Lunch Run"
            className="border rounded px-3 py-2 w-full"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="block font-medium">Description</label>
        <textarea
          placeholder="How'd it go? Share more about your activity and use @ to tag someone."
          className="w-1/2 border border-gray-300 rounded px-3 py-2 h-28"
        />
      </div>
      <hr className="my-6" />
      <div className="max-w-screen-xl">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 ">
          <div>
            <label className="block text-sm font-medium mb-1">
              Type of Run
            </label>
            <select
              className="border w-full rounded px-3 py-2"
              value={form.typeOfRun}
              onChange={(e) => setForm({ ...form, typeOfRun: e.target.value })}
            >
              <option value=""></option>
              <option value="race">Race</option>
              <option value="long">Long</option>
              <option value="tempo">Tempo</option>
            </select>
          </div>

          <div>
            <h2 className="block text-sm font-medium mb-1">Tags</h2>
            <div className="flex gap-4">
              {tags.map((tag) => (
                <label
                  key={tag.id}
                  className={`flex items-center gap-2 px-2 py-2 rounded-md border border-gray-500 text-sm font-medium cursor-pointer
              ${selectedTag === tag.id ? 'bg-gray-400' : ''}
            `}
                  style={{
                    clipPath:
                      'polygon(10% 0, 100% 10, 100% 100%, 10% 100%, 0 50%)',
                  }}
                >
                  <input
                    type="radio"
                    name="tag"
                    value={tag.id}
                    checked={selectedTag === tag.id}
                    onChange={() => setSelectedTag(tag.id)}
                    className="form-radio text-blue-600"
                  />
                  {tag.label}
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium mb-1">
              Private Notes
            </label>
            <textarea
              placeholder="Jot down private notes here. Only you can see these."
              rows={5}
              className="border w-full rounded px-3 py-2"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Privacy Controls
            </label>
            <div className="border rounded p-3 space-y-2">
              <div className="flex items-start gap-2">
                <input
                  type="radio"
                  checked={form.privacy === 'everyone'}
                  onChange={() => setForm({ ...form, privacy: 'everyone' })}
                />
                <div>
                  <p className="text-sm font-medium">Everyone</p>
                  <p className="text-xs text-gray-500">
                    Anyone can view this activity on leaderboards, segments,
                    etc.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-2 max-w-4xl mx-auto">
          <div className="mb-6">
            <label
              htmlFor="shoes"
              className="block text-sm font-medium text-gray-700"
            >
              Shoes
            </label>
            <div className="flex items-center space-x-2">
              <select
                id="shoes"
                name="shoes"
                className="mt-1 block w-60 rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
              >
                <option>No Shoes</option>
              </select>
              <button className="text-blue-600 hover:underline text-sm">
                + New Shoes
              </button>
            </div>
          </div>
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700">
                Perceived Exertion
                <span className="text-gray-400 text-xs px-3 cursor-pointer">
                  ⓘ
                </span>
              </label>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              How did that activity feel?
            </p>
            <div className="mt-3">
              <input
                type="range"
                min="1"
                max="10"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Easy</span>
                <span>Moderate</span>
                <span>Max Effort</span>
              </div>
            </div>
            <div className="mt-4 p-4 bg-gray-100 rounded-md text-sm text-gray-700">
              <strong className="block font-semibold mb-1">
                What Is Perceived Exertion?
              </strong>
              <p>
                Perceived Exertion is how hard your workout felt overall. Add it
                to your activities to track how your body is responding to your
                training. Perceived Exertion can also be used in place of heart
                rate data with subscription features, so you can better
                understand how your fitness is trending over time.
              </p>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700">
                Hidden Details
                <span className="text-gray-400 text-xs cursor-pointer px-2">
                  ⓘ
                </span>
              </label>
            </div>
            <div className="mt-3 space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4 text-blue-600"
                />
                <span className="text-sm text-gray-700">Start Time</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4 text-blue-600"
                />
                <span className="text-sm text-gray-700">Calories</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4 text-blue-600"
                />
                <span className="text-sm text-gray-700">Pace</span>
              </label>
            </div>
          </div>
        </div>
        <div className="flex gap-4 max-2xl pt-4">
          <button className="bg-blue-700 text-white px-5 py-2 rounded">
            Create
          </button>
          <button className="text-blue-600 font-medium">Cancel</button>
        </div>
      </div>
    </div>
  );
}
