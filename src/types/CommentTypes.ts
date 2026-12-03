import type { UserTypes } from "./usertypes"



export interface CommentTypes {
  _id: string
  image: string
  commentCreator: UserTypes
  content: string
  parentComment: CommentTypes
  likes: []
  createdAt: string
  likesCount : string

}

