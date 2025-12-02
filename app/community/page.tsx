'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LucideIcon, MessageCircle, Users } from 'lucide-react';
import { fetchCommunityPosts } from '@/lib/api'; // Assume this is a function to fetch community posts
import { Post } from '@/types'; // Assume Post is a defined TypeScript type
import 'tailwindcss/tailwind.css';

const CommunityPage: React.FC = () => {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchCommunityPosts();
        setPosts(data);
      } catch (err) {
        setError('Failed to load posts');
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 flex items-center">
        <Users className="mr-2" /> Community
      </h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-gray-700">{post.content}</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-500">{post.author}</span>
              <button
                className="flex items-center text-blue-500 hover:text-blue-700"
                onClick={() => router.push(`/community/${post.id}`)}
              >
                <MessageCircle className="mr-1" /> Discuss
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommunityPage;