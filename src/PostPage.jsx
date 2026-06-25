import {useContext} from 'react'
import DataContext from "./context/DataContext";
import api from "./api/posts";
import { useParams, Link, useNavigate } from "react-router-dom";


const PostPage = () => {
    const { posts,   setPosts  } = useContext(DataContext)
    const { id } = useParams();
    const navigate = useNavigate();
    const post = posts.find(post => (post.id).toString() === id);


    const handleDelete = async (id) => {
      try {
        await api.delete(`/posts/${id}`);
        const postLists = posts.filter((post) => post.id !== id);
        setPosts(postLists);
        navigate("/");
      } catch (err) {
        console.log(`Delete Error: ${err.message}`);
      }
    };

    return (
        <main className="PostPage">
            <article className="post">
                {post && (
                    <>
                        <h1>{post.title}</h1>
                        <p className="postDate">{post.datetime}</p>
                        <p className="postBody">{post.body}</p>
                        
                        {/* FIXED: Added missing '/post' base directory prefix to match your App.js route */}
                        <Link to={`/post/edit/${post.id}`}> 
                            <button className="editButton">Edit Post</button> 
                        </Link>
                        
                        <button className="deleteButton" onClick={() => handleDelete(post.id)}>
                            Delete Post
                        </button>
                    </>
                )}
                {!post && (
                    <>
                        <h2>POST NOT FOUND</h2>
                        <p>Well, that is disappointing.</p>
                        <p>
                            <Link to="/">Visit our HomePage</Link>
                        </p>
                    </>
                )}
            </article>
        </main>
    );
};

export default PostPage;
