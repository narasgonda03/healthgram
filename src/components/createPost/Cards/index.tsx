'use client';

import { useState } from 'react';
import React from 'react';
export default function CreatePostCard() {
  const [form, setForm] = useState({
    distance: '',
    distanceUnit: 'kilometers',
    elevation: '',
    elevationUnit: 'meters',
    duration: { hr: '', min: '', sec: '' },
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

  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const handleCheckbox = (section: string) => {
    setForm((prev) => ({
      ...prev,
      [section]: {},
    }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Upload Post</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium">Distance</label>
          <div className="flex">
            <input
              type="text"
              name="distance"
              value={form.distance}
              onChange={handleChange}
              className="border rounded-l px-3 py-2 w-full"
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
          <label className="block text-sm font-medium">Duration</label>
          <div className="grid grid-cols-3 text-gray-900 gap-1">
            <input
              type="text"
              name="hr"
              value={form.duration.hr}
              onChange={handleChange}
              placeholder="01"
              className="border px-2 py-2 text-center"
            />
            <input
              type="text"
              name="min"
              value={form.duration.min}
              onChange={handleChange}
              placeholder="00"
              className="border px-2 py-2 text-center"
            />
            <input
              type="text"
              name="sec"
              value={form.duration.sec}
              onChange={handleChange}
              placeholder="00"
              className="border px-2 py-2 text-center"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Elevation</label>
          <div className="flex">
            <input
              type="text"
              name="elevation"
              value={form.elevation}
              onChange={handleChange}
              className="border rounded-l px-3 py-2 w-full"
            />
            <select
              name="elevationUnit"
              value={form.elevationUnit}
              onChange={handleChange}
              className="border border-l-0 rounded-r px-2 py-2"
            >
              <option>meters</option>
              <option>feet</option>
            </select>
          </div>
        </div>
      </div>

      <hr className="my-6" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium">Sport</label>
          <select
            name="sport"
            value={form.sport}
            onChange={handleChange}
            className="border rounded px-3 py-2 w-full"
          >
            <option>Run</option>
            <option>Ride</option>
            <option>Walk</option>
          </select>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-sm font-medium">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="border rounded px-3 py-2 w-full"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium">Time</label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              className="border rounded px-3 py-2 w-full"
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
      <div className="mb-6">
        <label className="block text-sm font-medium">Description</label>
        <div className="grid md:grid-cols-2 ">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="How'd it go? Share more about your activity and use @ to tag someone."
            className="border rounded px-3 py-2 w-full"
          />
        </div>
      </div>
      <hr className="my-6" />
      <div className="max-w-screen-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 ">
          <div>
            <label className="block text-sm font-medium mb-1">
              Type of Run
            </label>
            <select
              className="border w-full rounded px-3 py-2"
              value={form.typeOfRun}
              onChange={(e) => setForm({ ...form, typeOfRun: e.target.value })}
            >
              <option value="">Select</option>
              <option value="race">Race</option>
              <option value="long">Long</option>
              <option value="tempo">Tempo</option>
            </select>
          </div>

          <div>
            <h2 className="font-normal mb-2">Tags</h2>
            <div className="flex gap-4">
              {tags.map((tag) => (
                <label
                  key={tag.id}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 text-sm font-medium cursor-pointer
              ${selectedTag === tag.id ? 'bg-gray-100' : ''}
            `}
                  style={{
                    clipPath:
                      'polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0 50%)',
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
          <div>
            <label className="block text-sm font-medium mb-1">Shoes</label>
            <div className="flex gap-2">
              <select
                className="border w-full rounded px-3 py-2"
                value={form.shoes}
                onChange={(e) => setForm({ ...form, shoes: e.target.value })}
              >
                <option>No Shoes</option>
                <option>Nike Zoom</option>
                <option>Adidas Ultraboost</option>
              </select>
              <button className="text-blue-600 text-sm font-medium">
                + New Shoes
              </button>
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
          <div>
            <label className="block text-sm font-medium mb-1">
              Perceived Exertion
            </label>
            <div className="flex flex-initial gap-2">
              <p className="text-sm mb-1">How did that activity feel?</p>
              <input
                type="range"
                min={0}
                max={10}
                value={form.perceivedEffort}
                onChange={(e) =>
                  setForm({ ...form, perceivedEffort: Number(e.target.value) })
                }
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>Easy</span>
                <span>Moderate</span>
                <span>Max Effort</span>
              </div>
              <p className="text-xs text-gray-600 mt-3">
                <strong>What is Perceived Exertion?</strong>
                <p>
                  {' '}
                  Perceived Exertion is how hard your workout felt overall. It
                  helps track how your body is responding. It can be used
                  instead of heart rate data.
                </p>
              </p>
            </div>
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
          <div>
            <label className="block text-sm font-semibold mb-2">
              Hidden Details
            </label>
            <div className="space-y-2">
              {['startTime', 'calories', 'pace'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={
                      form.hiddenDetails[
                        item as keyof typeof form.hiddenDetails
                      ]
                    }
                    onChange={() => handleCheckbox('hiddenDetails')}
                  />
                  <label className="text-sm">
                    {item
                      .split(/(?=[A-Z])/)
                      .join(' ')
                      .replace(/\b\w/g, (l) => l.toUpperCase())}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-4 pt-4">
          <button className="bg-blue-700 text-white px-5 py-2 rounded">
            Create
          </button>
          <button className="text-blue-600 font-medium">Cancel</button>
        </div>
      </div>
    </div>
  );
}
