

import Post from "./Post";

const Feed = ({ posts }) => {
  return (
    <>
      {/* FIXED: Added optional chaining (?.) to prevent mapping crashes if data structure changes */}
      {posts?.map(post => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};

export default Feed;
