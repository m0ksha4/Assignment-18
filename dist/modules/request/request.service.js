"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestService = void 0;
const request_repository_1 = require("../../DB/models/request/request.repository");
const common_1 = require("../../common");
const user_friend_repository_1 = require("../../DB/models/user-friend/user-friend.repository");
const block_repository_1 = require("../../DB/models/block/block.repository");
class RequestService {
    requestRepository;
    userFriendRepository;
    blockRepository;
    constructor(requestRepository, userFriendRepository, blockRepository) {
        this.requestRepository = requestRepository;
        this.userFriendRepository = userFriendRepository;
        this.blockRepository = blockRepository;
    }
    //send Request
    async sendRequest(senderId, receiverId) {
        if (senderId.toString() == receiverId.toString()) {
            throw new common_1.BadRequestExcepation('not allowed to send request to yourself');
        }
        //check if blocked
        const userBlocked = await this.blockRepository.getOne({ $or: [
                { blockerId: senderId, blockedId: receiverId },
                { blockerId: receiverId, blockedId: senderId }
            ] });
        if (userBlocked) {
            throw new common_1.BadRequestExcepation("user not found ");
        }
        //check if friends
        const userFriendExist = await this.userFriendRepository.getOne({
            $or: [
                { user: senderId, friend: receiverId }, { user: receiverId, friend: senderId }
            ]
        });
        if (userFriendExist) {
            throw new common_1.BadRequestExcepation("you are already friends");
        }
        //check sender send request or receiver
        const requestExist = await this.requestRepository.getOne({
            $or: [{ sender: senderId, receiver: receiverId },
                { sender: receiverId, receiver: senderId }
            ]
        });
        if (requestExist) {
            throw new common_1.ConflictExcepation("You cannot send request to this user");
        }
        // send notifaction to receiver 
        //send request 
        return await this.requestRepository.create({
            sender: senderId,
            receiver: receiverId
        });
    }
    async acceptRequest(userId, id) {
        //chech request
        const requestExist = await this.requestRepository.getOne({ _id: id });
        if (!requestExist) {
            throw new common_1.NotFoundExcepation("Request not found");
        }
        //check receiver accept request 
        if (!requestExist.receiver.equals(userId)) {
            throw new common_1.UnAutorizedExcepation("Not allowed to accept request");
        }
        //delete from requestTable
        await this.requestRepository.delete({ _id: id });
        //create user-friend table
        await this.userFriendRepository.create({
            user: userId,
            friend: requestExist.sender
        });
    }
    async declineRequest(userId, id) {
        //chech request
        const requestExist = await this.requestRepository.getOne({ _id: id });
        if (!requestExist) {
            throw new common_1.NotFoundExcepation("Request not found");
        }
        //chech sender || receiver
        if (!userId.equals(requestExist.sender) && !userId.equals(requestExist.receiver)) {
            throw new common_1.UnAutorizedExcepation("you don't allowed to decline request");
        }
        // if allowed decline request
        await this.requestRepository.delete({ _id: id });
    }
    /**
     @params userId => user loggedin (token)
     @params friendId
     */
    async removeFriend(userId, friendId) {
        //if user delete himself
        if (userId.equals(friendId)) {
            throw new common_1.BadRequestExcepation("you are not allowed remove your self");
        }
        // if exist && If you are allowed => remove from friends
        const { deletedCount } = await this.userFriendRepository.delete({
            $or: [{ user: userId, friend: friendId }, { user: friendId, friend: userId }]
        });
        if (deletedCount == 0) {
            throw new common_1.NotFoundExcepation("you are not friends");
        }
    }
}
exports.RequestService = RequestService;
exports.default = new RequestService(request_repository_1.requestRepo, user_friend_repository_1.userFriendRepo, block_repository_1.blockRepo);
