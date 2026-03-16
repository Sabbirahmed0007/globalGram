import React from 'react';
import { useLoaderData } from 'react-router';
import Post from './Post';

const Posts = () => {

    const posts = useLoaderData();
    console.log(posts.length);
    

    return (
        <div>
            <div className='border-y py-3'>
                <h1 className='text-xl font-bold '>All Posts { posts.length}</h1>
            </div>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    posts.map(post =><Post key={post.id} post={post}></Post>)
                }
            </div>
        </div>
    );
};

export default Posts;