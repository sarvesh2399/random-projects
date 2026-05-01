import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const ShowPosts = () => {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        const fetchPosts = async () => {
            const response = await axios.get("http://localhost:3000/posts");
            setPosts(response.data);
        };
        fetchPosts();
    }, []);

    return (
        <div className="posts-container">
            {posts.map((post, idx) => (
                <div key={idx} className="post-card">
                    <img src={post.image} alt="post" className="post-image" />
                    <p className="post-caption">{post.caption}</p>
                </div>
            ))}
        </div>
    );
};

export default ShowPosts;
