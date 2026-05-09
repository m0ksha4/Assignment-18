import express, { NextFunction, Request, Response } from "express"
import { authRouter, blockRouter, commentRouter, postRouter, requestRouter } from "./modules"
import { BadRequestExcepation, NotFoundExcepation } from "./common"
import { connectDB } from "./DB/connection"
import { redisConnect } from "./DB/redis.connect"
import { s3CloudProvider } from "./common/cloud/s3/init"
import { pipeline } from "node:stream"
import { promisify } from "node:util"
const pipelinePromise=promisify(pipeline)
export function bootstrap() {
  const app = express()
  const port = 3000
  // to get files
  app.use("/uploads/*paths",async(req: Request, res: Response, next: NextFunction)=>{
    let key=(req.params.paths as string[]).join('/')
    const fileExist=await s3CloudProvider.getFile(key)
    if(!fileExist){throw new NotFoundExcepation("file not found")}
    await pipelinePromise(fileExist,res)

  })
  //connect to DB
  connectDB()
  redisConnect()
  app.use(express.json())
//routing app
app.use("/auth",authRouter)
app.use("/post",postRouter)
app.use("/comment",commentRouter)
app.use("/request",requestRouter)
app.use("/block",blockRouter)


//global error handler
app.use((error:Error,req:Request,res:Response,next:NextFunction)=>{
res.status(error.cause as number || 500).json({
message:error.message,
success:false,
details:error instanceof BadRequestExcepation ? error.details:undefined,
stack:error.stack
})






//App listening
})
  app.listen(port, () => {
    console.log(`App Running On Port ${port}`)
  })
}