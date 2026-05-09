import { Types } from "mongoose";
import { requestRepo, RequestRepository } from "../../DB/models/request/request.repository";
import { BadRequestExcepation, ConflictExcepation, NotFoundExcepation, UnAutorizedExcepation } from "../../common";
import { userFriendRepo, UserFriendRepositort } from "../../DB/models/user-friend/user-friend.repository";
import { blockRepo, BlockRepository } from "../../DB/models/block/block.repository";

export class RequestService{
    constructor(
        private readonly requestRepository:RequestRepository,
        private readonly userFriendRepository:UserFriendRepositort,
         private readonly blockRepository:BlockRepository
    ){}
    //send Request
   async sendRequest(senderId:Types.ObjectId,receiverId:Types.ObjectId){
        if(senderId.toString() == receiverId.toString()){throw new BadRequestExcepation('not allowed to send request to yourself')}
        //check if blocked
         const userBlocked = await this.blockRepository.getOne({$or:[
            {blockerId:senderId,blockedId:receiverId},
        {blockerId:receiverId,blockedId:senderId}]})
        if(userBlocked){throw new BadRequestExcepation("user not found ")}
        //check if friends
       const userFriendExist = await this.userFriendRepository.getOne({
        $or:[
            {user:senderId,friend:receiverId},{user:receiverId,friend:senderId}]
       })
         if(userFriendExist){throw new BadRequestExcepation("you are already friends")}
        //check sender send request or receiver
       const requestExist= await this.requestRepository.getOne({
            $or:[{sender:senderId,receiver:receiverId},
                {sender:receiverId,receiver:senderId}
            ]})
            if(requestExist){throw new ConflictExcepation("You cannot send request to this user")}
        // send notifaction to receiver 
        //send request 
      return  await this.requestRepository.create({
            sender:senderId,
            receiver:receiverId
        })
    }
    async acceptRequest(userId:Types.ObjectId,id:Types.ObjectId){//userId>>receiver
        //chech request
       const requestExist= await this.requestRepository.getOne({_id:id})
       if(!requestExist){throw new NotFoundExcepation("Request not found")}
       //check receiver accept request 
       if(!requestExist.receiver.equals(userId)){throw new UnAutorizedExcepation("Not allowed to accept request")}
       //delete from requestTable
       await this.requestRepository.delete({_id:id})
       //create user-friend table
       await this.userFriendRepository.create({
        user:userId,
        friend:requestExist.sender
       })
    }
    async declineRequest(userId:Types.ObjectId,id:Types.ObjectId){
       //chech request
       const requestExist= await this.requestRepository.getOne({_id:id})
       if(!requestExist){throw new NotFoundExcepation("Request not found")}

       //chech sender || receiver
       if(!userId.equals(requestExist.sender)&& !userId.equals(requestExist.receiver))
        {throw new UnAutorizedExcepation("you don't allowed to decline request")}
    // if allowed decline request
    await this.requestRepository.delete({_id:id})
    }
    /**
     @params userId => user loggedin (token)
     @params friendId
     */
    async removeFriend (userId:Types.ObjectId,friendId:Types.ObjectId){
        //if user delete himself
        if(userId.equals(friendId)){throw new BadRequestExcepation("you are not allowed remove your self")}
        // if exist && If you are allowed => remove from friends
        const {deletedCount}=await this.userFriendRepository.delete({
            $or:[{user:userId,friend:friendId},{user:friendId,friend:userId}]})
            if(deletedCount==0){throw new NotFoundExcepation("you are not friends")} 
    }

}
export default new RequestService(requestRepo,userFriendRepo,blockRepo)