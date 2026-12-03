import { HiOutlineHeart, HiOutlineEllipsisHorizontal, HiOutlineArrowUturnLeft } from "react-icons/hi2";
import type { PostTypes } from "../../types/Post.types";
import  formDate from '../../helpers/formatDate'


function TopComment({ post  }: { post: PostTypes }) {
   
  return (
      <div className=" rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/80 to-white p-3">

      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold  text-violet-500">
            Top Comment
          </span>

          <span className="rounded-full bg-violet-100 px-2 py-1 text-[10px] font-bold text-violet-600">
            ★ Featured
          </span>
        </div>

        <button className="rounded-lg p-1.5 text-slate-400 transition hover:bg-violet-100 hover:text-violet-600">
          <HiOutlineEllipsisHorizontal className="text-xl" />
        </button>
      </div>

      {/* Comment */}
      <div className="flex items-start gap-3">

        <img
          src={post.topComment.commentCreator.photo}
          alt={post.topComment.commentCreator.name}
          className="h-10 w-10 rounded-xl object-cover ring-2 ring-white"
        />

        <div className="min-w-0 flex-1">

          {/* User Info */}
          <div className="mb-1 flex flex-col items-start">
            <h4 className="text-sm font-bold text-slate-900">
              {post.topComment.commentCreator.name}
            </h4>

            <span className="text-xs text-slate-400">
              @{post.topComment.commentCreator.username}· {formDate(post.topComment.createdAt)}
            </span>
          </div>

          {/* Comment Text */}
       {post.topComment.content&&   <p className="text-sm leading-6 text-slate-600  bg-white p-3 px-1 rounded-2xl overflow-hidden">
            {post.topComment.content}
          </p>}
       {post.topComment.image&&   <img
          src={post.topComment.image}
          alt={post.topComment.content}
          className=" mt-2 max-h-52 w-full rounded-2xl object-cover"
        />
       }
          {/* Comment Actions */}
          <div className="mt-3 flex flex-wrap items-center gap-4">

            <button className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 transition hover:text-violet-800">
              <HiOutlineHeart className="text-base" />
             {post.topComment.likesCount} Likes
            </button>

            <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-violet-600">
              <HiOutlineArrowUturnLeft className="text-base" />
              Reply
            </button>

           

          </div>
        </div>
      </div>

    
    </div>
  );
}

export default TopComment;