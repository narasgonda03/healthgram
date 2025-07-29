import FollowerCard from '@/components/notification';

const dummyFollowers = Array(8).fill({
  name: 'User Name',
  image: '/user.svg',
});

export default function Following() {
  return (
    <>
      <div className="w-full max-w-3xl rounded-md bg-gray-100 p-4">
        <h2 className="mb-2 text-2xl font-semibold">
          Find Your Friends On HealthGram
        </h2>
        <p className="mb-4 text-base text-gray-700">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
          accusamus, perspiciatis animi praesentium inventore ut at voluptatem
          fugiat delectus eligendi ab nesciunt quasi natus vero culpa quas
          officiis pariatur quod!
        </p>
        <button className="rounded bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700">
          Find Your Friends
        </button>
      </div>

      <div className="mt-4 flex w-full max-w-3xl flex-col gap-2">
        <FollowerCard {...dummyFollowers[0]} />
      </div>
    </>
  );
}
