"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const post_repository_1 = require("../../DB/models/post/post.repository");
const common_1 = require("../../common");
const user_reaction_repository_1 = require("../../DB/models/user-reaction/user-reaction.repository");
const init_1 = require("../../common/notification/firebase/init");
const init_2 = require("../../common/cache/redis/init");
class PostService {
    postRepository;
    userReactionRepository;
    cacheProvider;
    firebaPushNOtificationProvider;
    constructor(postRepository, userReactionRepository, cacheProvider, firebaPushNOtificationProvider) {
        this.postRepository = postRepository;
        this.userReactionRepository = userReactionRepository;
        this.cacheProvider = cacheProvider;
        this.firebaPushNOtificationProvider = firebaPushNOtificationProvider;
    }
    async create(createPostDTO, userId) {
        return await this.postRepository.create({ ...createPostDTO, userId });
    }
    async addReaction(addReactionDTO, userId) {
        //check post existence
        const postExist = await this.postRepository.getOne({ _id: addReactionDTO.postId });
        if (!postExist) {
            throw new common_1.NotFoundExcepation("post not found");
        }
        //check userReaction
        const userReaction = await this.userReactionRepository.getOne({
            onModel: common_1.ON_MODEL.Post,
            refId: addReactionDTO.postId,
            userId
        });
        //if no reaction >> create new reaction
        if (!userReaction) {
            await this.userReactionRepository.create({
                onModel: common_1.ON_MODEL.Post,
                refId: addReactionDTO.postId,
                userId,
                reaction: addReactionDTO.reaction
            });
            await this.postRepository.updateOne({ _id: addReactionDTO.postId }, { $inc: { reactionsCount: 1 } });
            //all from tokens related to postExist.userId
            //cache get all fcm tokens set [fcm1,fcm2,..]
            const fcmToken = await this.cacheProvider.getAllSet(`${postExist.userId.toString()}:FCM`);
            await this.firebaPushNOtificationProvider.sendAll(fcmToken, {
                title: `recent post you shared`,
                body: `${userId.toString()} has react to your post by ${addReactionDTO.reaction}`
            });
            return;
        }
        //if same reaction >> remove reaction 
        if (userReaction.reaction == addReactionDTO.reaction) {
            await this.userReactionRepository.delete({ _id: userReaction._id });
            await this.postRepository.updateOne({ _id: addReactionDTO.postId }, { $inc: { reactionsCount: -1 } });
            return;
        }
        // if diffrent reaction 
        await this.userReactionRepository.updateOne({ _id: userReaction._id }, { reaction: addReactionDTO.reaction });
        const fcmToken = await this.cacheProvider.getAllSet(`${postExist.userId.toString()}:FCM`);
        await this.firebaPushNOtificationProvider.sendAll(fcmToken, {
            title: `recent post you shared`,
            body: `${userId.toString()} has react to your post by ${addReactionDTO.reaction}`
        });
        return;
    }
}
exports.PostService = PostService;
exports.default = new PostService(new post_repository_1.PostRepository(), new user_reaction_repository_1.UserReactionRepository(), init_2.redisCacheProvider, init_1.firebaPushNOtificationProvider);
