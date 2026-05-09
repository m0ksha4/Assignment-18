import { Types } from "mongoose";
import { blockRepo, BlockRepository } from "../../DB/models/block/block.repository";
import { BadRequestExcepation, NotFoundExcepation } from "../../common";
import { userFriendRepo, UserFriendRepositort } from "../../DB/models/user-friend/user-friend.repository";
import { userRepo, UserRepository } from "../../DB/models/user/user.repository";

export class BlockService{
    constructor(
        private readonly blockRepository:BlockRepository,
        private readonly userFriendRepository:UserFriendRepositort,
        private userRepository : UserRepository){}
   async blockUser(blockerId:Types.ObjectId,blockedId:Types.ObjectId){
        //check blocker != blocked
        if(blockerId.toString() === blockedId.toString()){
            throw new BadRequestExcepation(" you can't blocked yourself")}
        //check blocked exist
        const userExist = await this.userRepository.getOne({_id:blockedId})
        if(!userExist){throw new NotFoundExcepation("The user you are blocking does not exist")}
        // check blocked userExist
        const blockedExist = await this.blockRepository.getOne({ blockerId, blockedId })
        if(blockedExist){throw new BadRequestExcepation("User already blocked")}
        //delete from friends
        await this.userFriendRepository.delete({$or: [
      { user: blockerId, friend: blockedId },
      { user: blockedId, friend: blockerId }
   ]})
        // blocked user
        return await this.blockRepository.create({blockerId,blockedId})
        

    }
    async unblockUser(blockerId: Types.ObjectId, blockedId: Types.ObjectId) {
   const blockExist = await this.blockRepository.getOne(
      { blockerId, blockedId });

   if (!blockExist) {
      throw new BadRequestExcepation("Block not found");
   }

   return await this.blockRepository.delete(
    { blockerId, blockedId }
   );
}
async getBlockedUsers(blockerId: Types.ObjectId) {
   return await this.blockRepository.getAll({
      blockerId
   });
}
}
export default new BlockService(blockRepo,userFriendRepo,userRepo)