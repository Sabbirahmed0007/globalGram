import React from 'react';
import { Link } from 'react-router';

const Post = ({post}) => {
    const {id, title, body, tags, reactions, views } = post;

    return (
        <Link to={`/user/${id}`}>
        <div className="max-w-md p-6  shadow-lg rounded-xl border mx-auto h-64">

            <h2 className="text-lg font-bold mb-2">{title}</h2>

            <p className="text-gray-600 mb-4">
                {body.slice(0, 120)}...
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((tag, index) => (
                    <span
                        key={index}
                        className="px-2 py-1 text-sm bg-blue-100 text-blue-600 rounded"
                    >
                        #{tag}
                    </span>
                ))}
            </div>

            {/* Reactions */}
            <div className="flex justify-between text-sm text-gray-500">
                <p className='font-medium'>👍 {reactions.likes}</p>
                <p className='font-medium'>👎 {reactions.dislikes}</p>
                <p className='font-medium'>👁 {views}</p>
            </div>

        </div>
        </Link>
    );
};

export default Post;