import type { CommentTypes } from "./CommentTypes"
import type { UserTypes } from "./usertypes"

export interface PostTypes {
  _id: string
  body: string
  image: string
  privacy: string
  user: UserTypes
  likes: string
  createdAt: string
  commentsCount: number
  topComment: CommentTypes
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
  bookmarked: boolean
}

