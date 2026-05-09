import { NextFunction, Request, Response, Router } from "express";
import requestService from "./request.service";
import { Types } from "mongoose";
const router = Router()

//send request
router.post("/:receiverId",async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.sendRequest(
    new Types.ObjectId("69e3e918d5ed872351ddc326"),
    new Types.ObjectId(req.params.receiverId as string))
  return res.sendStatus(204)
})

//accept request
router.post("/accept/:id",async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.acceptRequest(
    new Types.ObjectId("69e9023a83d68ae48edfca18"),
    new Types.ObjectId(req.params.id as string))
  return res.sendStatus(204)
})


//decline Request
router.delete("/decline/:id",async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.declineRequest(
    new Types.ObjectId("69e9023a83d68ae48edfca18"),
    new Types.ObjectId(req.params.id as string))
  return res.sendStatus(204)
})

//remove friend
router.delete("/remove/:friendId",async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.removeFriend(
    new Types.ObjectId("69e9023a83d68ae48edfca18"),
    new Types.ObjectId(req.params.friendId as string))
  return res.sendStatus(204)
})
export default router