import Header from '../healthgram/header';
import CreatePostForm from './Cards';

export default function CreatePost() {
  return (
    <div className="w-full lg:sticky">
      <Header />
      <div>
        <CreatePostForm />
      </div>
    </div>
  );
}
