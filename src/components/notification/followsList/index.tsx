import FollowerCard from '../Cards/followerCard';

const dummyFollowers = Array(8).fill({
  name: 'User Name',
  image: '/user.svg',
  time: '2w',
});

export default function FollowsList() {
  return (
    <div className="flex flex-col gap-3">
      {dummyFollowers.map((follower, index) => (
        <FollowerCard key={index} {...follower} />
      ))}
    </div>
  );
}
