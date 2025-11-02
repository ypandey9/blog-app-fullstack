import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axiosInstance";

type Post = { id: string; title: string; body: string; author?: string };

export default function PostsList() {
  const queryClient = useQueryClient();

  // Fetch all posts
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: () => api.get("/posts").then((res) => res.data),
  });

  // Delete post mutation
  const deletePost = useMutation({
    mutationFn: (id: string) => api.delete(`/posts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  if (isLoading) return <p>Loading posts...</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>All Posts</h2>
      <Link to="/create">
        <button style={{ marginBottom: "1rem" }}>➕ Create New Post</button>
      </Link>

      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id} style={{ marginBottom: "1rem" }}>
              <h3>{post.title}</h3>
              <p>{post.body.slice(0, 100)}...</p>
              <small>✍️ {post.author || "Anonymous"}</small>
              <br />
              <Link to={`/posts/${post.id}`}>
                <button>🔍 View</button>
              </Link>{" "}
              <Link to={`/edit/${post.id}`}>
                <button>✏️ Edit</button>
              </Link>{" "}
              <button
                onClick={() => {
                  if (window.confirm("Delete this post?")) {
                    deletePost.mutate(post.id);
                  }
                }}
              >
                🗑️ Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
