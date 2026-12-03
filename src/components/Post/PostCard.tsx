import {
  HiOutlineHeart,
  HiOutlineChatBubbleOvalLeft,
  HiOutlineShare,
  HiOutlineEllipsisHorizontal,

} from "react-icons/hi2";
import type { PostTypes } from "../../types/Post.types";
import { FcLike } from "react-icons/fc";
import { FaCommentDots, FaShareAlt } from "react-icons/fa";
import TopComment from "../comments/TopComment";
import { Link } from "react-router-dom";
import type { CommentTypes } from "../../types/CommentTypes";
import Comment from "../comments/Comment";
import formDate from "../../helpers/formatDate";
import {  useState } from "react";

import LayerDUSPost from "./LayerDUSPost";
interface postCardPropsI {
  post: PostTypes;
  hidedetails?: boolean;
  comments?: CommentTypes[];
}

function PostCard({ post, hidedetails, comments }: postCardPropsI) {
  const [layerOpen, setLayerOpen] = useState(false);
  





  // console.log(post);
  return (
    <>
      <article className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-violet-100/60">
        {/* Post Header */}
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <img
              src={post.user.photo}
              alt={post.user.name}
              className="h-12 w-12 rounded-2xl object-cover ring-2 ring-violet-100"
            />

            <div>
              <h3 className="font-bold text-slate-900">{post.user.name}</h3>

              <p className="text-xs text-slate-400">
                @{post.user.username} ·{formDate(post.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end relative gap-2">
            <button
              onClick={() => setLayerOpen(!layerOpen)}
              className="rounded-xl p-2 text-slate-400 transition hover:bg-violet-50 hover:text-violet-600"
            >
              <HiOutlineEllipsisHorizontal className="text-2xl" />
            </button>
            {layerOpen && (
              <>
              <LayerDUSPost setLayerOpen={setLayerOpen}  post={post}></LayerDUSPost>
              </>
            )}
          </div>
        </div>

        {/* Post Content */}
        {post.body && (
          <div className="px-5 pb-4">
            <p className="text-sm leading-7 text-slate-600">{post.body}</p>
          </div>
        )}

        {/* Post Image */}
        {post.image && (
          <div className="px-5">
            <img
              src={post.image}
              alt="Post"
              className="max-h-[450px] w-full rounded-2xl object-cover"
            />
          </div>
        )}

        {/* Post Statistics */}
        <div>
          <div className="px-4 pb-2 pt-3 text-sm text-slate-500">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <div className="flex items-end gap-1">
                <FcLike fontSize={23} />

                <button
                  type="button"
                  className="font-semibold transition cursor-pointer hover:text-[#1877f2] hover:underline"
                >
                  {post.likesCount} likes
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
                <span className="flex items-center gap-1">
                  {" "}
                  {post.sharesCount} <FaShareAlt fontSize={18} />
                </span>
                <span className="flex items-center gap-1">
                  {" "}
                  {post.commentsCount} <FaCommentDots fontSize={18} />
                </span>
                {!hidedetails && (
                  <Link
                    to={`/postdetails/${post._id}`}
                    className="rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
                  >
                    View details
                  </Link>
                )}
              </div>
            </div>
          </div>
          <div className="mx-5 border-t border-slate-100"></div>
        </div>

        {/* Post Actions */}
        <div className="grid grid-cols-3 gap-2 p-3">
          <button className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-600">
            <HiOutlineHeart className="text-xl" />
            Like
          </button>

          <Link
            to={`/postdetails/${post._id}`}
            className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
          >
            <HiOutlineChatBubbleOvalLeft className="text-xl" />
            Comment
          </Link>

          <button className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-600">
            <HiOutlineShare className="text-xl" />
            Share
          </button>
        </div>

        {comments ? (
          <Comment comments={comments} post={post}></Comment>
        ) : (
          post.topComment && <TopComment post={post} />
        )}
      </article>
    </>
  );
}

export default PostCard;
