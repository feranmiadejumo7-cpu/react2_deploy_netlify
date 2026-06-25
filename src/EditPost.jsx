
import { useContext, useState, useEffect } from 'react';
import DataContext from "./context/DataContext";
import api from "./api/posts";
import { format } from "date-fns";
import { useParams, Link, useNavigate } from "react-router-dom";

const EditPost = () => {
    const [editTitle, setEditTitle] = useState("");
    const [editBody, setEditBody] = useState("");
    const { posts, setPosts } = useContext(DataContext);
    const navigate = useNavigate();
    const { id } = useParams();
    
    const post = posts.find(post => String(post.id) === String(id));

    useEffect(() => {
        if (post) {
            setEditTitle(post.title);
            setEditBody(post.body);
        }
    }, [post]); // Simplified: setEditTitle and setEditBody are stable functions and don't need to be here

    // FIXED: Changed to accept the event 'e' to handle submit cleanly
    const handleEdit = async (e) => {
        e.preventDefault(); // Prevents page reload
        if (!post) return;

        const datetime = format(new Date(), "MMMM dd, yyyy pp");
        const updatedPost = { id: post.id, title: editTitle, datetime, body: editBody };
      
        try {
            const response = await api.put(`/posts/${post.id}`, updatedPost);
            setPosts(posts.map((p) => (p.id === post.id ? { ...response.data } : p)));
            setEditTitle("");
            setEditBody("");
            navigate("/");
        } catch (err) {
            console.log(`Error: ${err.message}`);
        }
    };

    return (
        <main className="NewPost">
            {post && (
                <>
                    <h2>Edit Post</h2>
                    {/* FIXED: Bound handleEdit directly to the form submission */}
                    <form className="newPostForm" onSubmit={handleEdit}>
                        <label htmlFor="postTitle">Title:</label>
                        <input
                            id="postTitle"
                            type="text"
                            required
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                        />

                        <label htmlFor="postBody">Post:</label>
                        <textarea 
                            id="postBody"
                            required
                            value={editBody}
                            onChange={(e) => setEditBody(e.target.value)}
                        />

                        {/* FIXED: Removed onClick so standard HTML form validation works */}
                        <button type="submit">
                            Submit
                        </button>
                    </form>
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
        </main>
    );
};

export default EditPost;
