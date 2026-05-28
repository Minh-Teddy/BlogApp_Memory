import { useState } from 'react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Send } from 'lucide-react';
import { Comment, User } from '../../types';

interface CommentSectionProps {
  comments: Comment[];
  currentUser: User;
  onAddComment: (content: string, parentId?: number) => void;
}

function CommentItem({ comment, onReply, depth = 0 }: { comment: Comment; onReply: (content: string, parentId: number) => void; depth?: number }) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const handleReply = () => {
    if (replyContent.trim()) {
      onReply(replyContent, comment.id);
      setReplyContent('');
      setShowReplyForm(false);
    }
  };

  return (
    <div className={`${depth > 0 ? 'ml-8 pl-4 border-l-2 border-border' : ''}`}>
      <div className="mb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
            {comment.user.fullName.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm">{comment.user.fullName}</span>
              <span className="text-xs text-muted-foreground">
                {format(new Date(comment.createAt), 'dd MMM yyyy, HH:mm', { locale: vi })}
              </span>
            </div>
            <p className="text-foreground">{comment.content}</p>
            <button
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="text-sm text-primary hover:underline mt-1"
            >
              Trả lời
            </button>
          </div>
        </div>

        {showReplyForm && (
          <div className="ml-13 mt-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Viết trả lời..."
                className="flex-1 bg-input-background rounded-xl px-4 py-2 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleReply();
                }}
              />
              <button
                onClick={handleReply}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {comment.replies && comment.replies.length > 0 && (
        <div className="space-y-3">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} onReply={onReply} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function CommentSection({ comments, currentUser, onAddComment }: CommentSectionProps) {
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment);
      setNewComment('');
    }
  };

  return (
    <div className="bg-card rounded-[20px] p-6 border border-border shadow-md">
      <h3 className="mb-6">Bình luận ({comments.length})</h3>

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
            {currentUser.fullName.charAt(0)}
          </div>
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Viết bình luận..."
              className="flex-1 bg-input-background rounded-xl px-4 py-2 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-4">
          {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            onReply={onAddComment}
          />
        ))}
      </div>

      {comments.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          Chưa có bình luận nào. Hãy là người đầu tiên bình luận!
        </p>
      )}
    </div>
  );
}
