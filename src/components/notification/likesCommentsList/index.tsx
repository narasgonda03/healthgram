import LikesCommentsCard from "../Cards/likesCommentsCard";

const likesCommentsData = [
    {
        name: 'User Name',
        image: '/user.svg',
        message: 'liked the post you posted.',
        time: '1w',
        postImage: 'Default_pfp.svg',
    },
    {
        name: 'User Name',
        image: '/user.svg',
        message: 'posted something you might like. Wanna check it out?',
        time: '1w',
       
    },
    {
        name: 'User Name',
        image: '/user.svg',
        message: 'liked the post you posted.',
        time: '1w',
        postImage: 'Default_pfp.svg',
    },
    {
        name: 'User Name',
        image: '/user.svg',
        message: 'posted something you might like. Wanna check it out?',
        time: '1w',
    },
    {
        name: 'User Name',
        image: '/user.svg',
        message: 'liked the post you posted.',
        time: '1w',
        postImage: 'Default_pfp.svg',
    },
    {
        name: 'User Name',
        image: '/user.svg',
        message: 'posted something you might like. Wanna check it out?',
        time: '1w',
    },
    {
        name: 'User Name',
        image: '/user.svg',
        message: 'liked the post you posted.',
        time: '1w',
        postImage: 'Default_pfp.svg',
    },

];

export default function LikesCommentsList() {
    return (
        <div className="flex flex-col gap-2">
            {likesCommentsData.map((item, index) => (
                <LikesCommentsCard key={index} {...item} />
            ))}
        </div>
    );
}
