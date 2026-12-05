import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  RefreshCw,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { getStudioTokens } from './ui/StudioPrimitives.jsx';

export default function CommentsView({
  activeChannelKey = 'anymyn-finance',
  onOpenYouTubeSettings,
  showToast,
  dark = true
}) {
  const [comments, setComments] = useState([]);
  const [moderationStatus, setModerationStatus] = useState('published');
  const [isLoading, setIsLoading] = useState(false);
  const [requiresUpgrade, setRequiresUpgrade] = useState(false);
  const [upgradeMessage, setUpgradeMessage] = useState('');
  const [replyTextMap, setReplyTextMap] = useState({});
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [isReplying, setIsReplying] = useState(false);

  const { surface, btnPrimary, btnSecondary, btnGhost, inputCls } = getStudioTokens(dark);
  const chParam =
    activeChannelKey && activeChannelKey !== 'all'
      ? `&channelKey=${encodeURIComponent(activeChannelKey)}`
      : '';

  const fetchComments = async (status = moderationStatus) => {
    setIsLoading(true);
    setRequiresUpgrade(false);
    try {
      const res = await fetch(`/api/youtube/comments?moderationStatus=${status}${chParam}`);
      const data = await res.json();
      if (data.requiresPermissionUpgrade) {
        setRequiresUpgrade(true);
        setUpgradeMessage(data.message || '');
        setComments([]);
      } else if (data.success) {
        setComments(data.threads || []);
      } else {
        showToast?.(data.error || 'Failed to fetch comments', 'error');
        setComments([]);
      }
    } catch (err) {
      showToast?.(err.message, 'error');
      setComments([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments(moderationStatus);
  }, [moderationStatus, activeChannelKey]);

  const handleReply = async (parentId) => {
    const text = replyTextMap[parentId];
    if (!text || !text.trim()) return;

    setIsReplying(true);
    try {
      const res = await fetch('/api/youtube/comments/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parentId, text: text.trim() })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.('Reply published successfully on YouTube', 'success');
        setReplyTextMap((prev) => ({ ...prev, [parentId]: '' }));
        setActiveReplyId(null);
        await fetchComments(moderationStatus);
      } else if (data.requiresPermissionUpgrade) {
        showToast?.(data.message, 'error');
        onOpenYouTubeSettings?.();
      } else {
        showToast?.(data.error || 'Failed to send reply', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsReplying(false);
    }
  };

  const handleModerate = async (commentId, actionStatus) => {
    try {
      const res = await fetch('/api/youtube/comments/moderate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId, moderationStatus: actionStatus, banAuthor: false })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.(
          `Comment ${actionStatus === 'published' ? 'approved' : 'rejected'}`,
          'success'
        );
        await fetchComments(moderationStatus);
      } else {
        showToast?.(data.error || 'Moderation action failed', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Comments</h1>
          <p className="text-xs opacity-60 mt-0.5">
            Moderate viewer threads and reply directly from Studio
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className={`inline-flex p-1 rounded-xl ${dark ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
            {[
              { id: 'published', label: 'Published' },
              { id: 'heldForReview', label: 'Held for Review' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setModerationStatus(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  moderationStatus === tab.id
                    ? dark
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-white text-zinc-900 shadow-sm'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => fetchComments(moderationStatus)}
            disabled={isLoading}
            className={`px-3 py-1.5 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnSecondary}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {requiresUpgrade ? (
        <div className={`rounded-2xl p-10 text-center space-y-4 ${surface}`}>
          <MessageSquare className="w-9 h-9 mx-auto text-amber-500 opacity-80" />
          <div>
            <h2 className="text-base font-semibold">Comments Moderation Permission Needed</h2>
            <p className="text-xs opacity-60 mt-1 max-w-md mx-auto">
              {upgradeMessage ||
                'Authorize YouTube comments scope (youtube.force-ssl) to read, reply, and moderate held threads.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenYouTubeSettings}
            className={`px-4 py-2.5 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
          >
            Authorize
          </button>
        </div>
      ) : comments.length === 0 ? (
        <div className={`rounded-2xl p-10 text-center text-xs opacity-60 ${surface}`}>
          {isLoading
            ? 'Loading comments…'
            : `No ${moderationStatus === 'heldForReview' ? 'held' : 'published'} comments for this workspace.`}
        </div>
      ) : (
        <div className="space-y-3">
          {comments.map((thread) => (
            <div key={thread.id} className={`rounded-2xl p-5 space-y-3 ${surface}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  {thread.authorProfileImageUrl && (
                    <img
                      src={thread.authorProfileImageUrl}
                      alt=""
                      className="w-5 h-5 rounded-full object-cover"
                    />
                  )}
                  <span className="font-semibold">{thread.authorDisplayName}</span>
                  <span className="opacity-45">·</span>
                  <span className="opacity-55">
                    {thread.publishedAt ? new Date(thread.publishedAt).toLocaleDateString() : ''}
                  </span>
                  {thread.videoId && (
                    <>
                      <span className="opacity-45">·</span>
                      <span className="font-mono text-amber-500">{thread.videoId}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  {moderationStatus === 'heldForReview' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleModerate(thread.id, 'published')}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <ThumbsUp className="w-3 h-3" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleModerate(thread.id, 'rejected')}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <ThumbsDown className="w-3 h-3" />
                        Reject
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveReplyId(activeReplyId === thread.id ? null : thread.id)
                    }
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${btnSecondary}`}
                  >
                    Reply
                  </button>
                </div>
              </div>

              <p
                className="text-sm opacity-90 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: thread.textDisplay || '' }}
              />

              {thread.replies?.length > 0 && (
                <div
                  className={`pl-4 border-l space-y-2 ${
                    dark ? 'border-white/10' : 'border-zinc-200'
                  }`}
                >
                  {thread.replies.map((rep) => (
                    <div key={rep.id} className="text-xs">
                      <span className="font-semibold">{rep.authorDisplayName}</span>{' '}
                      <span className="opacity-45">
                        · {rep.publishedAt ? new Date(rep.publishedAt).toLocaleDateString() : ''}
                      </span>
                      <p
                        className="opacity-80 mt-0.5"
                        dangerouslySetInnerHTML={{ __html: rep.textDisplay || '' }}
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeReplyId === thread.id && (
                <div className="pt-2 flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={replyTextMap[thread.id] || ''}
                    onChange={(e) =>
                      setReplyTextMap((prev) => ({ ...prev, [thread.id]: e.target.value }))
                    }
                    placeholder="Write a public reply..."
                    className={`flex-1 ${inputCls}`}
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isReplying}
                      onClick={() => handleReply(thread.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnPrimary}`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      {isReplying ? 'Sending…' : 'Send Reply'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveReplyId(null)}
                      className={`px-3 py-2 rounded-lg text-xs cursor-pointer ${btnGhost}`}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
