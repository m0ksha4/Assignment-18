import { model, Schema } from "mongoose";
import { IBlock } from "../../../common/interfaces/block.interface";
const schema =new Schema<IBlock>({
blockerId:{type:Schema.Types.ObjectId,ref:"User",required:true},
blockedId:{type:Schema.Types.ObjectId,ref:"User",required:true}
})
 export const Block = model("Block",schema)