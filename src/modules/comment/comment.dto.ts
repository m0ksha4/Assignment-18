import { Types } from "mongoose"

export interface CreateCommentDTO{
    content?:string
    attachment?:string
    mentions:Types.ObjectId[]
        //userId:from token / mandatory
        //postId: params / mandatory
        //parentId: params / optional
}
export interface UpdateCommentDTO{
    content?:string
    attachment?:string
    mentions:Types.ObjectId[]
 
}