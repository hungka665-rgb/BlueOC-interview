import { useQuery } from "@tanstack/react-query";
import { fetchCommentsByPostId } from "../api/comments";
import { queryKeys } from "../queryKeys";

interface Props {
  postId: number;
}

export function PostComments({ postId }: Props) {
  const {
    data: comments = [],
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: queryKeys.comments(postId),
    queryFn: () => fetchCommentsByPostId(postId),
  });

  return (
    <section className="comments-section">
      <h2 className="comments-title">
        Bình luận {!loading && `(${comments.length})`}
      </h2>

      {loading && <p className="comments-status">Đang tải bình luận…</p>}
      {error && (
        <p className="form-error">
          {error instanceof Error ? error.message : "Failed to load comments"}
        </p>
      )}

      {!loading && !error && (
        <ul className="comments-list">
          {comments.map((c) => (
            <li key={c.id} className="comment-item">
              <div className="comment-header">
                <strong className="comment-author">{c.name}</strong>
                <span className="comment-email">{c.email}</span>
              </div>
              <p className="comment-body">{c.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
