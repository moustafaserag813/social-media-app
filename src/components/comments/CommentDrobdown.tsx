
import axios from "axios";
import { useContext } from "react";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";
import { authCreatedContext } from "../../context/authCreatedContext";
import type { CommentTypes } from "../../types/CommentTypes";
import type { PostTypes } from "../../types/Post.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Spinner, toast } from "@heroui/react";

function CommentDropdown({
  editingComment,
  post,
  onEdit,
}: {
  editingComment: CommentTypes;
  post: PostTypes;
  onEdit: () => void;
}) {
  const { token } = useContext(authCreatedContext);

  const queryclient = useQueryClient();

  function deletComment() {
    return axios.delete(
      `https://route-posts.routemisr.com/posts/${post._id}/comments/${editingComment._id}`,
      {
        headers: {
          token: token,
        },
      }
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: deletComment,

    onSuccess: (res) => {
      toast.success(res.data.message);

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
    <div className="absolute right-7 top-10 z-50 w-48 overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5 shadow-xl shadow-slate-200/60">

      {/* Update */}
      <button
        onClick={onEdit}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
      >
        <HiOutlinePencilSquare className="text-lg" />
        <span>Edit comment</span>
      </button>

      {/* Delete */}
      <button
        disabled={isPending}
        onClick={() => mutate()}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50 hover:text-red-600"
      >
        <HiOutlineTrash className="text-lg" />

        <span>
          {isPending ? (
            <>
              <Spinner className="text-[18px]" /> Deleting...
            </>
          ) : (
            "Delete Comment"
          )}
        </span>
      </button>

    </div>
  );
}

export default CommentDropdown;
