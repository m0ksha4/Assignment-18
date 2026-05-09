import { Types } from "mongoose";

export interface IBlock{
    blockerId:Types.ObjectId;// => Registered user
    blockedId:Types.ObjectId 
}