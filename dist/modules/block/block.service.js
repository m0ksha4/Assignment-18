"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockService = void 0;
const block_repository_1 = require("../../DB/models/block/block.repository");
const common_1 = require("../../common");
const user_friend_repository_1 = require("../../DB/models/user-friend/user-friend.repository");
const user_repository_1 = require("../../DB/models/user/user.repository");
class BlockService {
    blockRepository;
    userFriendRepository;
    userRepository;
    constructor(blockRepository, userFriendRepository, userRepository) {
        this.blockRepository = blockRepository;
        this.userFriendRepository = userFriendRepository;
        this.userRepository = userRepository;
    }
    async blockUser(blockerId, blockedId) {
        //check blocker != blocked
        if (blockerId.toString() === blockedId.toString()) {
            throw new common_1.BadRequestExcepation(" you can't blocked yourself");
        }
        //check blocked exist
        const userExist = await this.userRepository.getOne({ _id: blockedId });
        if (!userExist) {
            throw new common_1.NotFoundExcepation("The user you are blocking does not exist");
        }
        // check blocked userExist
        const blockedExist = await this.blockRepository.getOne({ blockerId, blockedId });
        if (blockedExist) {
            throw new common_1.BadRequestExcepation("User already blocked");
        }
        //delete from friends
        await this.userFriendRepository.delete({ $or: [
                { user: blockerId, friend: blockedId },
                { user: blockedId, friend: blockerId }
            ] });
        // blocked user
        return await this.blockRepository.create({ blockerId, blockedId });
    }
    async unblockUser(blockerId, blockedId) {
        const blockExist = await this.blockRepository.getOne({ blockerId, blockedId });
        if (!blockExist) {
            throw new common_1.BadRequestExcepation("Block not found");
        }
        return await this.blockRepository.delete({ blockerId, blockedId });
    }
    async getBlockedUsers(blockerId) {
        return await this.blockRepository.getAll({
            blockerId
        });
    }
}
exports.BlockService = BlockService;
exports.default = new BlockService(block_repository_1.blockRepo, user_friend_repository_1.userFriendRepo, user_repository_1.userRepo);
