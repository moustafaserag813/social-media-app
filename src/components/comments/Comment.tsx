import type { CommentTypes } from "../../types/CommentTypes";
import { FiHeart, FiCornerUpLeft, FiMoreHorizontal } from "react-icons/fi";
import type { PostTypes } from "../../types/Post.types";
import { useContext, useState } from "react";
import axios from "axios";
import { authCreatedContext } from "../../context/authCreatedContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@heroui/react";
import { userDataCreatedContext } from "../../context/userDataCreated.context";
import formDate from "../../helpers/formatDate";
import CommentDropdown from "./CommentDrobdown";
import CommentForm from "./CommentForm";
import { buildCommentFormData } from "../../helpers/formData.comment";

export default function Comment({
  comments,
  post,
}: {
  comments: CommentTypes[];
  post: PostTypes;
}) {
  const queryclient = useQueryClient();
  const { token } = useContext(authCreatedContext);

  const [inputValue, setInputValue] = useState("");
  const [imgFile, setImgFile] = useState<File | string>("");
  const [srcImg, setSrcImg] = useState("");

  // Dropdown state
  const [openedDropdown, setOpenedDropdown] = useState<string | null>(null);

  // Edit state
  const [editingComment, setEditingComment] = useState<CommentTypes | null>(
    null,
  );

  const { userData } = useContext(userDataCreatedContext);

  // CREATE COMMENT
  function sendCommentData() {
    const commentData = buildCommentFormData({
      content: inputValue,
      imageFile: imgFile,
    });

    return axios.post(
      `https://route-posts.routemisr.com/posts/${post._id}/comments`,
      commentData,
      {
        headers: { token },
      },
    );
  }

  const { isPending: LoadingSendComment, mutate: sendCommentFn } = useMutation({
    mutationFn: sendCommentData,

    onSuccess: (res) => {
      setInputValue("");
      setImgFile("");
      setSrcImg("");

      queryclient.invalidateQueries({
        queryKey: ["postdetails", post._id],
      });

      queryclient.invalidateQueries({
        queryKey: ["comments", post._id],
      });

      toast.success(res.data.message);
    },

    onError: (res) => {
      toast.danger(res.message);
    },
  });

  // UPDATE COMMENT
  function updateCommentData() {
    if (!editingComment?._id) return;

    const formData = new FormData();

    formData.append("content", inputValue);

   
    return axios.put(
      `https://route-posts.routemisr.com/posts/${post._id}/comments/${editingComment._id}`,
      formData,
      {
        headers: { token },
      },
    );
  }

  const { isPending: LoadingUpdateComment, mutate: updateCommentFn } =
    useMutation({
      mutationFn: updateCommentData,

      onSuccess: (res) => {
        toast.success(res.data.message);

        setEditingComment(null);
        setInputValue("");
        setImgFile("");
        setSrcImg("");

        queryclient.invalidateQueries({
          queryKey: ["comments", post._id],
        });

        queryclient.invalidateQueries({
          queryKey: ["postdetails", post._id],
        });
      },

      onError: (res) => {
        toast.danger(res.message);
      },
    });

  return (
    <section className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="mb-7 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Comments{" "}
            <span className="text-slate-400">{post.commentsCount}</span>
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Join the conversation and share your thoughts
          </p>
        </div>

        <button className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600">
          Most relevant
        </button>
      </div>

      {/* Comments */}
      {comments.map((comment) => (
        <div key={comment._id} className="space-y-6">
          <article className="flex items-start gap-3">
            <img
              src={comment.commentCreator.photo}
              alt={comment.commentCreator.name}
              className="h-10 w-10 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
              {/* Comment Content */}
              <div className="rounded-2xl bg-slate-50 p-4 relative">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {comment.commentCreator.name}
                    </h3>

                    <p className="text-xs text-slate-400">
                      {comment.commentCreator.username} ·{" "}
                      {formDate(comment.createdAt)}
                    </p>
                  </div>

                  {userData.user?._id === comment.commentCreator._id && (
                    <FiMoreHorizontal
                      onClick={() => {
                        setOpenedDropdown((prev) =>
                          prev === comment._id ? null : comment._id,
                        );
                      }}
                      className="cursor-pointer text-xl text-slate-400"
                    />
                  )}
                </div>

                {/* Dropdown */}
                {openedDropdown === comment._id && (
                  <CommentDropdown
                    editingComment={comment}
                    post={post}
                    onEdit={() => {
                      setEditingComment(comment);
                      setInputValue(comment.content ?? "");
                      setSrcImg(comment.image ?? "");
                      setImgFile("");
                      setOpenedDropdown(null);
                    }}
                  />
                )}

                {/* Original Comment */}
                {comment.content && (
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {comment.content}
                  </p>
                )}

                {comment.image && (
                  <div className="relative mt-3 w-fit">
                    <img
                      src={comment.image}
                      alt="Comment image"
                      className="h-32 w-32 rounded-xl border border-slate-200 object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Like & Reply */}
              <div className="mt-3 flex gap-5 px-3 text-xs font-semibold text-slate-400">
                <span className="flex items-center gap-1.5">
                  <FiHeart /> {comment.likesCount}
                </span>

                <span className="flex items-center gap-1.5">
                  <FiCornerUpLeft /> Reply
                </span>
              </div>
            </div>
          </article>
        </div>
      ))}

      <CommentForm
        mode={editingComment ? "update" : "create"}
        editingComment={editingComment}
        setEditingComment={setEditingComment}
        inputValue={inputValue}
        setInputValue={setInputValue}
        srcImg={srcImg}
        setSrcImg={setSrcImg}
        setImgFile={setImgFile}
        sendCommentFn={editingComment ? updateCommentFn : sendCommentFn}
        LoadingSendComment={
          editingComment ? LoadingUpdateComment : LoadingSendComment
        }
      />

      {/* Load More */}
      {post.commentsCount > 10 && (
        <button className="mt-7 w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
          Load more comments
        </button>
      )}
    </section>
  );
}
