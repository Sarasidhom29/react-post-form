export default function PostsList({ posts, setPosts }) {
  return (
    <div className="posts-list container">
      {posts.map((post, index) => (
        <div className="card my-3" key={index}>
          <div className="card-body">
            <h3>Post {index + 1}</h3>
            <ul className="list-unstyled">
              <li>
                Author: <span>{post.author}</span>
              </li>
              <li>
                Title: <span>{post.title}</span>
              </li>
              <li>
                Body of the post:
                <p>{post.body}</p>
              </li>
              <li>
                Public: <span>{post.public ? "true" : "false"}</span>
              </li>
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}