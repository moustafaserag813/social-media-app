import { useContext } from 'react'
import PostCard from './PostCard'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { authCreatedContext } from '../../context/authCreatedContext'
import PostsSkeleton from '../PostsSkeleton'
 
import { IoCloseCircleOutline } from "react-icons/io5";

export default function PostDetails( ) {

    const {id} = useParams()
  
    const {token} = useContext(authCreatedContext)

    function getPostDetails(){
    return    axios.get(`https://route-posts.routemisr.com/posts/${id}` , {
            headers : {
                token : token
            }
        })
    }

    
  const {data , isError , isLoading , error} =  useQuery({
        queryKey :['postdetails' , id],
        queryFn : getPostDetails,
        gcTime : 1000 * 60
    })
    
    
  function getCommentsPost() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10
`, {
      headers: {
        token: token,
      },
    });
  }

  const { data : commentsData} = useQuery({
    queryKey: ["comments", id],
    queryFn: getCommentsPost,
    gcTime: 1000 * 60,
  });




 if (isLoading) {
    return <PostsSkeleton />;
  }
  if (isError) {
    return (
      <h1 className=" h-full bg-danger text-4xl text-white text-center">
        {error.message}
      </h1>
    )}




  
return (
  <main className="min-h-screen bg-[#f5f6fc] px-4 py-8">

    {/* Page Header */}
    <div className="mx-auto mb-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <Link  to={'/'} className='flex items-center text-2xl bg-[#5A8EFA] text-white rounded-2xl px-2 py-1'><IoCloseCircleOutline  className='text-3xl'/> Home </Link>
        <div className='text-center'>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Post Details
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Explore this post and join the conversation
          </p>
        </div>

        <span className="rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 shadow-sm">
          Post
        </span>
      </div>
    </div>
    {/* Post Content */}
    <section className="mx-auto max-w-4xl">
        


      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_25px_rgba(15,23,42,0.04)]">

        <PostCard post={data?.data.data.post} comments={commentsData?.data.data.comments }  hidedetails={true}  />



      </div>

    </section>

  </main>
);

}
