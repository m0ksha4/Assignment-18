import { NextFunction, Request, Response, Router } from "express";
import blockService from "./block.service";
import { Types } from "mongoose";

const router = Router()

router.post("/:blockedId",async (req:Request,res:Response,next:NextFunction)=>{
   await blockService.blockUser(
    new Types.ObjectId("69e9023a83d68ae48edfca18"),
    new Types.ObjectId(req.params.blockedId as string))
  return res.sendStatus(204)
})

export default router