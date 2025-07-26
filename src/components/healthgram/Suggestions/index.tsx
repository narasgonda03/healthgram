'use client';

export default function SuggestionsList() {
  const users = Array(5).fill('User name');

  return (
    <div className="bg-violet-100 rounded-xl p-4 shadow">
      <h3 className="text-lg font-semibold text-black mb-4">Quick Search</h3>
      <input
        className="w-full border p-2 text-xm rounded-3xl mb-4"
        type="text"
        placeholder="Type Here To Search"
      />
      <h3 className="text-lg text-black font-semibold mb-2">Suggestions</h3>

      {users.map((user, i) => (
        <div key={i} className="flex items-center justify-between mb-[10px]">
          <div className="flex items-center gap-2">
            <img
              src="Assets/user.svg"
              className="h-[50px] w-[50px] rounded-full"
            />
            <div>
              <p className="font-medium text-[14.9px] leading-[100%] tracking-normal text-gray-800">
                {user}
              </p>
              <p className="text-xs text-gray-500">Profession</p>
            </div>
          </div>
          <button className="bg-[#3E2ED1] text-white px-8 py-1  rounded-3xl text-xm">
            Follow
          </button>
        </div>
      ))}
    </div>
  );
}
