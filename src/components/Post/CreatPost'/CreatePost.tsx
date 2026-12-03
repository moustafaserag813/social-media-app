import { useContext, useRef, useState } from "react";
import { HiOutlineFaceSmile, HiOutlinePhoto } from "react-icons/hi2";
import { userDataCreatedContext } from "../../../context/userDataCreated.context";
import { FaRegTrashAlt } from "react-icons/fa";
import axios from "axios";
import { authCreatedContext } from "../../../context/authCreatedContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, toast } from "@heroui/react";
import { buildPostFormData } from "../../../helpers/postFormData";
export default function CreatePost() {
  const { userData } = useContext(userDataCreatedContext);
  const {token}= useContext(authCreatedContext)

  const postBody = useRef<HTMLTextAreaElement>(null);
  const imgFile = useRef<HTMLInputElement>(null);

  const [srcImg, setSrcImg] = useState("");


function getDataToPost() {

const formdata = buildPostFormData({
  body: postBody.current?.value,
  imageFile: imgFile.current?.files?.[0] ?? null,
})



return axios.post('https://route-posts.routemisr.com/posts' ,formdata , {
  headers: {
    token : token
  }
})

}


 const queryclient =    useQueryClient()

  const {  mutate }=    useMutation({
  mutationFn :getDataToPost,
  onSuccess:(response)=>{
queryclient.invalidateQueries({queryKey : ['allPosts']})
deleteImg()
console.log(response.data.message)
toast.success(response.data.message)
  },
  onError: (response)=>{
    toast.danger(response.message)
  }

}
)

  function imgPreview() {
    if (imgFile?.current?.files?.[0]) {
      setSrcImg(URL.createObjectURL(imgFile?.current?.files?.[0]));
    }
  }
  function deleteImg(){
    setSrcImg('')
  }



  return (

    
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 font-bold text-violet-600">
          {userData.user.name}
        </div>

        <textarea
          ref={postBody}
          className="flex-1 rounded-2xl bg-slate-50 px-4 py-3 text-lg text-slate-800"
          placeholder=" What's happening today?"
        ></textarea>
      </div>

      <div className="my-4 border-t border-slate-100" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-4">
          <label
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-violet-600 "
            htmlFor="imgInput"
          >
            <HiOutlinePhoto className="text-xl text-emerald-500" />
            Photo
          </label>

          <input
            onChange={imgPreview}
            ref={imgFile}
            id="imgInput"
            type="file"
            className="hidden"
          ></input>

          <label
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-violet-600"
            htmlFor="feelingInput"
          >
            <HiOutlineFaceSmile className="text-xl text-amber-500" />
            Feeling
          </label>
          <input id="feelingInput" type="text" className="hidden"></input>
        </div>

        {srcImg && (
          <div className=" relative">
            <img src={srcImg} alt={'post image'} className="rounded-2xl" />
            <FaRegTrashAlt onClick={deleteImg}
             className=" absolute top-4 end-3 text-red-600 cursor-pointer text-2xl"/>
          </div>
        )}
        

        <Button
        onClick={()=>mutate()}
        className="w-full"  slot='close'>
             Create Post
         </Button>
      </div>
      
    </div>
  );
}
