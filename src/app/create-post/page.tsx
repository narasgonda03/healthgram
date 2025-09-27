'use client';
import { Suspense } from 'react';
import CreatePostForm from '@/components/createPost';

export default function CreatePostPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<div>Loading...</div>}>
        <CreatePostForm />
      </Suspense>
    </div>
  );
}
