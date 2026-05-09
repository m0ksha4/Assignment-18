import { IUserFriend } from "../../../common";
import { AbstractRepository } from "../../abstract.repository"
import { UserFriend } from "./user-friend.model";

export class UserFriendRepositort extends AbstractRepository <IUserFriend>{
    constructor(){
        super(UserFriend)
    }
} 
export const userFriendRepo= new UserFriendRepositort()