'use client';
import React from 'react';
import { Input } from '../../ui/input';

export default function SuggestionsList() {
  const users = Array(5).fill('User name');

  return (
    <div className="rounded-xl bg-violet-100 p-4 shadow">
      <h3 className="mb-4 text-lg font-semibold text-black">Quick Search</h3>
      <Input
        className="text-xm mb-4 w-full rounded-3xl border p-2"
        type="text"
        placeholder="Type Here To Search"
      />
      <h3 className="mb-2 text-lg font-semibold text-black">Suggestions</h3>

      {users.map((user, i) => (
        <div key={i} className="mb-[10px] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="Assets/user.svg"
              className="h-[50px] w-[50px] rounded-full"
            />
            <div>
              <p className="text-[14.9px] font-medium leading-[100%] tracking-normal text-gray-800">
                {user}
              </p>
              <p className="text-xs text-gray-500">Profession</p>
            </div>
          </div>
          <button className="text-xm rounded-3xl bg-[#3E2ED1] px-8 py-1 text-white">
            Follow
          </button>
        </div>
      ))}
    </div>
  );
}
