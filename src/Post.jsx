import {Link} from 'react-router-dom'

const Post = ({post}) => {

    return(
        <article className="post">
            <Link to={`/post/${post.id}`}> 
           <h1> {post.title}  </h1>
           <p className="postDate"> {post.datetime} </p>
            
             </Link>

             <p className="postBody">
                {
                    (post.body).length <= 38
                    ? post.body 
                    : `${(post.body).slice(0, 38)}...`
                }

             </p>

    
        </article>
    )
}

export default Post

// import { Link } from 'react-router-dom';

// const Post = ({ post }) => {
//   // FIXED: Defensive safeguard to return null if post data hasn't loaded yet
//   if (!post) return null;

//   return (
//     <article className="post">
//       {/* FIXED: Using optional chaining on post.id to build the dynamic link safely */}
//       <Link to={`/post/${post?.id}`}> 
//         <h1>{post?.title || "Untitled Post"}</h1>
//         <p className="postDate">{post.datetime || "No date provided"}</p>
//       </Link>

//       <p className="postBody">
//         {
//           // FIXED: Optional chaining prevents crashes if post.body is empty or undefined
//           (post?.body || '').length <= 38
//             ? post?.body 
//             : `${(post?.body || '').slice(0, 38)}...`
//         }
//       </p>
//     </article>
//   );
// };

// export default Post;
