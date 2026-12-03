
import { FiImage, FiSend, FiSmile } from "react-icons/fi";
import { MdScheduleSend } from "react-icons/md";
import { userDataCreatedContext } from "../../context/userDataCreated.context";
import { useContext, useRef, type Dispatch, type SetStateAction } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import type { CommentTypes } from "../../types/CommentTypes";
import { create } from "axios";

interface CommentFormProps {
  mode: "create" | "update";

  LoadingSendComment: boolean;
  sendCommentFn: () => void;

  inputValue: string;
  setInputValue: Dispatch<SetStateAction<string>>;

  srcImg: string;
  setSrcImg: Dispatch<SetStateAction<string>>;

  setImgFile: Dispatch<SetStateAction<File | string>>;
setEditingComment: React.Dispatch<
  React.SetStateAction<CommentTypes | null>
>;
  editingComment?: CommentTypes;
}

export default function CommentForm({
  mode,
  LoadingSendComment,
  sendCommentFn,
  inputValue,
  srcImg,
  setSrcImg,
  setInputValue,
  setImgFile,
  setEditingComment ,
}: CommentFormProps) {

  const { userData } = useContext(userDataCreatedContext);

  const imgFileRef = useRef<HTMLInputElement>(null);

  function imgPreview(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    setImgFile(file);

    const imageUrl = URL.createObjectURL(file);

    setSrcImg(imageUrl);
  }

  function deleteImg() {
    setSrcImg("");
    setImgFile("");

    if (imgFileRef.current) {
      imgFileRef.current.value = "";
    }
  }

  return (
    <div className="mt-8 flex items-start gap-3">

      <img
        src={userData.user.photo}
        alt={userData?.user.name}
        className="h-11 w-11 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-3">

        {/* Textarea */}
        <textarea
          placeholder="Write a comment..."
          rows={2}
          className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-slate-400"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        {/* Image Preview */}
        {mode === 'create' && srcImg &&  
         (
          <div className="relative mt-3 w-fit">

            <img
              src={srcImg}
              alt="Comment preview"
              className="h-32 w-32 rounded-xl border border-slate-200 object-cover"
            />

            <FaRegTrashAlt
              onClick={deleteImg}
              className="absolute -right-2 -top-2 cursor-pointer rounded-full bg-white p-1 text-2xl text-red-500 shadow"
            />

          </div>
        )}

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">

          <div className="flex gap-3 text-lg text-slate-400">

            <input
              type="file"
              id={`imgInput-${mode}`}
              className="hidden"
              accept="image/*"
              onChange={imgPreview}
              ref={imgFileRef}
            />

            <label htmlFor={`imgInput-${mode}`}>
              <FiImage className="cursor-pointer hover:text-violet-600" />
            </label>

            <FiSmile />

          </div>

  <div className=" flex gap-2">
        
{mode === "update" && (
  <button
    type="button"
    onClick={() => {
      setEditingComment(null);
      setInputValue("");
      setImgFile("");
      setSrcImg("");
    }}
  >
    Cancel
  </button>
)}
  <button
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white disabled:opacity-60"
            onClick={() => sendCommentFn()}
            disabled={LoadingSendComment}
          >
            {LoadingSendComment ? (
              <span className="flex items-center gap-1">
                <MdScheduleSend className="text-[14px]" />
                Sending...
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <FiSend />
                {mode === "create" ? "Post Comment" : "Update Comment"}
              </span>
            )}
          </button>
  </div>
        </div>
      </div>
    </div>
  );
}
