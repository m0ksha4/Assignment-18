import { Types } from "mongoose"
import { SYS_USER_REALATION } from "../enums"

export interface IUserFriend{
    user:Types.ObjectId,
    friend:Types.ObjectId,
    closeFriend:boolean,
    realationship:SYS_USER_REALATION

}