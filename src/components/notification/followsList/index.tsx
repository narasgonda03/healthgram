// import { useFollowers } from '@/hooks/activity/follower.action';
// import FollowerCard from '../Cards/followerCard';

// export default function FollowsList() {
//   const { followers } = useFollowers();

//   // if (isLoading) return <p>Loading followers...</p>;
//   // if (isError) return <p>Error loading followers.</p>;

//   return (
//     <div className="flex flex-col gap-2">
//       <FollowerCard
//         key={followers.data.id}
//         firstName={followers.data.friendFirstName || 'Unknown'}
//         lastName={followers.data.friendLastName || ''}
//         image="/user.svg"
//         createdAt={followers.data.createdAt}
//       />
//     </div>
//   );
// }
