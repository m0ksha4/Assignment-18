import { model, Schema } from "mongoose";
import { IRequest } from "../../../common";

const schema = new Schema<IRequest>({
sender:{type:Schema.Types.ObjectId,required:true,ref:"User"},
receiver:{type:Schema.Types.ObjectId,required:true,ref:"User"}
},{timestamps:true})
export const Request = model("Request",schema) 