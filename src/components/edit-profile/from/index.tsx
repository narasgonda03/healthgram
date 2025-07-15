'use client';

import { useState } from 'react';

export default function ProfileForm() {
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        bio: '',
        specialty: '',
    });

    const handleChange = (
       
    ) => {
        setFormData({ ...formData });
    };

    const handleSubmit = () => {
    };

    return (
        <div className="flex flex-col w-full md:w-2/3 bg-white p-6 rounded-lg shadow">
            <div className="block md:hidden text-center text-lg font-semibold">
                <h2 className="text-lg font-semibold mb-4">Profile</h2>
                <div className='flex justify-center mb-2'>
                    <img
                        src="/user.svg"
                        alt="Profile"
                        className="w-28 h-28 rounded-full object-cover border-4 border-white mb-2"
                    />
                </div>
                <p className="font-semibold text-lg">User Name</p>
                <p className="text-gray-500 text-sm mb-6">@user_name</p>
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium">Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-[#ccc] rounded-lg px-3 py-2 mt-1 outline-none"
                />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium">User Name:</label>
                <input
                    type="text"
                    name="username"
                    placeholder="@user_name"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full border border-[#ccc] rounded-lg px-3 py-2 mt-1 outline-none"
                />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium">Bio</label>
                <textarea
                    name="bio"
                    placeholder="Enter details"
                    value={formData.bio}
                    onChange={handleChange}
                    className="w-full border border-[#ccc] rounded-lg px-3 py-2 mt-1 outline-none h-24"
                />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium">Specialty:</label>
                <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    className="w-full border border-[#ccc] rounded-lg px-3 py-2 mt-1 outline-none"
                >
                    <option value="">Select</option>
                </select>
            </div>

            <button
                onClick={handleSubmit}
                className="w-full bg-[#312e81] hover:bg-[#3730a3] text-white py-2 rounded-full font-semibold"
            >
                Save
            </button>
        </div>
    );
}
