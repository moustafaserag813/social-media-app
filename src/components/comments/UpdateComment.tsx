
// import {
//   HiOutlinePencilSquare,
//   HiOutlineXMark,
//   HiOutlineCheck,
//   HiOutlineSparkles,
//   HiOutlineChatBubbleLeftRight,
// } from "react-icons/hi2";
import type { CommentTypes } from "../../types/CommentTypes";
// import { FaRegTrashAlt } from "react-icons/fa";
// import { buildCommentFormData } from "../../helpers/formData.comment";
// import axios from "axios";
// import { useContext } from "react";
// import { authCreatedContext } from "../../context/authCreatedContext";
// import { toast } from "@heroui/react";
// import { QueryClient } from "@tanstack/react-query";



export default function CommentUpdate({selectedComment} :{selectedComment : CommentTypes}) {


//   const { token } = useContext(authCreatedContext);


//   function updatePost() {
//     const formdata = buildCommentFormData({
//       content: postbody.current?.value,
//       imageFile: imgFile.current?.files?.[0] ?? null,
//     });

//     return axios.put(
//       `https://route-posts.routemisr.com/posts/${post._id}`,
//       formdata,
//       {
//         headers: {
//           token: token,
//         },
//       },
//     );
//   }

// //   const { mutate: updateFn, isPending: LoadingUpdate } = useMutation({
// //     mutationFn: updatePost,
// //     onSuccess: (response) => {
// //       toast.success(response.data.message);
// //       QueryClient.invalidateQueries({ queryKey: ["allPosts"] });
     
// //     },
// //   });
// //   function imgPreview() {
// //     if (imgFile?.current?.files?.[0]) {
// //       setSrcImg(URL.createObjectURL(imgFile?.current?.files?.[0]));
// //     }
// //   }
// //   function deleteImg() {
// //     setSrcImg("");
// //   }





  return (<></>
//     <div className="relative z-100 overflow-hidden rounded-2xl border border-violet-100 bg-white p-4 shadow-lg shadow-violet-100/50">

//       {/* Top Decoration */}
//       <div className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-violet-100/70 blur-2xl" />

//       {/* Header */}
//       <div className="relative mb-4 flex items-center justify-between">

//         <div className="flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-md shadow-violet-200">
//             <HiOutlinePencilSquare className="text-xl" />
//           </div>

//           <div>
//             <h3 className="text-sm font-bold text-slate-800">
//               Edit your comment
//             </h3>
//             <p className="text-xs text-slate-400">
//               Make your thoughts better
//             </p>
//           </div>
//         </div>

//         <span className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-[10px] font-bold text-violet-600">
//           EDITING
//         </span>
//       </div>

//       {/* Editor */}
//       <div className="relative rounded-xl border border-violet-100 bg-slate-50/80 p-3 transition focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-50">

//         <div className="mb-3 flex items-center justify-between">
//           <span className="text-[10px] font-bold tracking-widest text-slate-400">
//             YOUR COMMENT
//           </span>

//           <HiOutlineChatBubbleLeftRight className="text-lg text-violet-400" />
//         </div>

//         <textarea
//           defaultValue={selectedComment.content}
//           rows={3}
//           placeholder="Write something..."
//           className="w-full resize-none bg-transparent text-sm leading-6 text-slate-700 outline-none placeholder:text-slate-400"
//         />
// {/* 
// {srcImg && (
//           <div className="relative mt-3 w-fit">
//             <img
//               src={}
//               alt="Comment preview"
//               className="h-32 w-32 rounded-xl border border-slate-200 object-cover"
//             />

//             <FaRegTrashAlt
//               onClick={deleteImg}
//               className="absolute -right-2 -top-2 cursor-pointer rounded-full bg-white p-1 text-2xl text-red-500 shadow"
//             />
//           </div>
//         )} */}

//         <div className="mt-2 flex items-center justify-between border-t border-slate-200/70 pt-3">
//           <div className="flex items-center gap-1.5 text-xs text-slate-400">
//             <HiOutlineSparkles className="text-violet-500" />
//             Express yourself freely
//           </div>

       
//         </div>
//       </div>

//       {/* Footer Actions */}
//       <div className="relative mt-4 flex items-center justify-end gap-2">

//         <button className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-slate-700">
//           <HiOutlineXMark className="text-base" />
//           Cancel
//         </button>

//         <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-200">
//           <HiOutlineCheck className="text-base" />
//           Update comment
//         </button>

//       </div>
//     </div>
  );
}
