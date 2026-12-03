import axios from "axios";
import PostCard from "../../components/Post/PostCard";
import LeftSIdeBar from "./LeftSIdeBar";
import RigtSideBar from "./RigtSideBar";
import { useContext } from "react";

import { authCreatedContext } from "../../context/authCreatedContext";
import { useQuery } from "@tanstack/react-query";

import PostsSkeleton from "../../components/PostsSkeleton";
import type { PostTypes } from "../../types/Post.types";
import { CreatePostModel } from "../../components/Post/CreatPost'/CreatePostModel";

function Feed() {
  



  
  const{token} = useContext(authCreatedContext)

   

  function getAllPosts() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        token,
      },
    });
  }
 
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["allPosts"],
    queryFn: getAllPosts,
    retry: 2,
  });
 
  if (isLoading) {
    return <PostsSkeleton />;
  }
  if (isError) {
    return (
      <h1 className=" h-full bg-danger text-4xl text-white text-center">
        {error.message}
      </h1>
    );
  }


 
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Sidebar */}

        <LeftSIdeBar />

        {/* Main Feed */}
        <section className="space-y-6 lg:col-span-6">
          {/* Create Post */}
         <CreatePostModel></CreatePostModel>

          {/* Posts */}

          {data?.data.data.posts.map((post: PostTypes) => {
            return <PostCard post={post}  hidedetails={false}/>;
          })}
        </section>
        {/* Right Sidebar */}
        <RigtSideBar />
      </div>
    </main>
  );
}

export default Feed;
