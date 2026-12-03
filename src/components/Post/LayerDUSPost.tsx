import { Spinner, toast } from "@heroui/react";
import { useContext, useRef, useState } from "react";
import {
  HiOutlineBookmark,
  HiOutlineFaceSmile,
  HiOutlineGlobeAlt,
  HiOutlinePencilSquare,
  HiOutlinePhoto,
  HiOutlineTrash,
  HiXMark,
} from "react-icons/hi2";
import { userDataCreatedContext } from "../../context/userDataCreated.context";
import type { PostTypes } from "../../types/Post.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { authCreatedContext } from "../../context/authCreatedContext";
import { buildPostFormData } from "../../helpers/postFormData";

export default function LayerDUSPost({
  post,
  setLayerOpen,
}: {
  post: PostTypes;
  setLayerOpen: (x: boolean) => void;
}) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { userData } = useContext(userDataCreatedContext);

  const { token } = useContext(authCreatedContext);

  const queryclient = useQueryClient();

  function deletePost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${post._id}`, {
      headers: {
        token: token,
      },
    });
  }

  const { mutate, isPending } = useMutation({
    mutationFn: deletePost,
    onSuccess: (response) => {
      queryclient.invalidateQueries({ queryKey: ["allPosts"] });
      toast.success(response.data.message);
      setLayerOpen(false);
    },
    onError: (Response) => {
      toast.danger(Response.message);
    },
  });

  const postbody = useRef<HTMLTextAreaElement>(null);
  const imgFile = useRef<HTMLInputElement>(null);
  const [srcImg, setSrcImg] = useState(post.image);


  
  function updatePost() {
    const formdata = buildPostFormData({
      body: postbody.current?.value,
      imageFile: imgFile.current?.files?.[0] ?? null,
    });

    return axios.put(
      `https://route-posts.routemisr.com/posts/${post._id}`,
      formdata,
      {
        headers: {
          token: token,
        },
      },
    );
  }

  const { mutate: updateFn, isPending: LoadingUpdate } = useMutation({
    mutationFn: updatePost,
    onSuccess: (response) => {
      toast.success(response.data.message);
      queryclient.invalidateQueries({ queryKey: ["allPosts"] });
      setIsEditOpen(false);
      setLayerOpen(false);
    },
  });
  function imgPreview() {
    if (imgFile?.current?.files?.[0]) {
      setSrcImg(URL.createObjectURL(imgFile?.current?.files?.[0]));
    }
  }
  function deleteImg() {
    setSrcImg("");
  }

  return (
    <div className="absolute right-0 top-8 z-50 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
      {userData.user._id === post.user._id ? (
        <>
          {/* Update */}
          <button
            onClick={() => setIsEditOpen(!isEditOpen)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
          >
            <HiOutlinePencilSquare className="text-lg" />
            <span>Update </span>
          </button>
          {isEditOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-6 backdrop-blur-sm">
              <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      Edit 
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Make changes to your post
                    </p>
                  </div>

                  <button
                    onClick={() => setIsEditOpen(false)}
                    className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-500"
                  >
                    <HiXMark className="text-xl" />
                  </button>
                </div>

                {/* Body */}
                <div className="space-y-5 p-5">
                  {/* User Info */}
                  <div className="flex items-center gap-3">
                    <img
                      src={userData.user?.photo}
                      alt={userData.user?.name}
                      className="h-11 w-11 rounded-full object-cover ring-2 ring-violet-100"
                    />

                    <div>
                      <h3 className="text-sm font-bold text-slate-800">
                        {userData.user?.name}
                      </h3>

                      <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <HiOutlineGlobeAlt />
                        {userData.user?.username}
                      </div>
                    </div>
                  </div>

                  {/* Text Area */}
                  <textarea
                    defaultValue={post.body}
                    ref={postbody}
                    placeholder="What's on your mind?"
                    rows={5}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
                  />

                  {/* Image Preview */}
                  {srcImg && (
                    <div className="relative overflow-hidden rounded-xl border border-slate-200">
                      <img
                        src={srcImg}
                        alt="Post preview"
                        className="max-h-64 w-full object-contain"
                      />

                      <button
                        onClick={deleteImg}
                        className="absolute right-3 top-3 rounded-full bg-slate-900/70 p-2 text-white"
                      >
                        <HiXMark />
                      </button>
                    </div>
                  )}

                  {/* Add to Post */}
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                    <span className="text-sm font-semibold text-slate-600">
                      Add to your post
                    </span>

                    <div className="flex gap-3">
                      <label
                        className="rounded-lg p-2 text-emerald-500 transition hover:bg-emerald-50"
                        htmlFor="imgFile"
                      >
                        <HiOutlinePhoto className="text-2xl" />
                      </label>

                      <input
                        onChange={imgPreview}
                        ref={imgFile}
                        id="imgFile"
                        type="file"
                        className="hidden"
                      ></input>
                      <label
                        className="rounded-lg p-2 text-amber-500 transition hover:bg-amber-50"
                        htmlFor="feeling"
                      >
                        <HiOutlineFaceSmile className="text-2xl" />
                      </label>
                      <input type="text" id="feeling" className="hidden" />
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex gap-3 border-t border-slate-100 p-5">
                  <button
                    onClick={() => setIsEditOpen(false)}
                    className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    disabled={LoadingUpdate}
                    onClick={() => updateFn()}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:from-violet-700 hover:to-purple-700"
                  >
                    {LoadingUpdate ? (
                      <>
                        <Spinner /> Updating...
                      </>
                    ) : (
                      <>
                        <HiOutlinePencilSquare className="text-lg" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}{" "}
          {/* Delete */}
          <button
            disabled={isPending}
            onClick={() => mutate()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <HiOutlineTrash className="text-lg" />
            {isPending ? (
              <>
                <Spinner /> Deleting
              </>
            ) : (
              <span>Delete post</span>
            )}
          </button>
        </>
      ) : (
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-600">
          <HiOutlineBookmark className="text-lg" />
          <span>Save post</span>
        </button>
      )}
    </div>
  );
}
