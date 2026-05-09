import { email } from "zod";
import { BadRequestExcepation, compaer, ConflictExcepation, generateAccessToken, generateOTP, generateRefreshToken, hash, NotFoundExcepation, sendEmail, UnAutorizedExcepation } from "../../common";
import { IMailProvider } from "../../common/email/mail.interface";
import { nodemailerProvider } from "../../common/email/nodemailer/init";
import { decryption, encryption } from "../../common/utils/crypto.utils";
import { userRepo, UserRepository } from "../../DB/models/user/user.repository";
import { redisClient } from "../../DB/redis.connect";
import { deleteFromCache, getFromCache, setIntoCache } from "../../DB/redis.service";
import { LoginDOT, ResetPasswordDOT, SendOtpDTO, SignupDTO, VerifyAccountDTO } from "./auth.dto";
import { ICacheProvider } from "../../common/cache/cache.interface";
import { redisCacheProvider } from "../../common/cache/redis/init";
//single tone
class AuthService{
   
    constructor( 
    private userRepository : UserRepository,
    private mailProvider:IMailProvider,
  private cacheProvider:ICacheProvider){
    }
   async signup (signupDTO:SignupDTO){
    //check userExists
       const userExist= await this.userRepository.getOne({email:signupDTO.email})
       if(userExist){throw new ConflictExcepation("user already exists")}
     //hashed password
      signupDTO.password =await hash(signupDTO.password)
    //encryption phoneNumber
      if(signupDTO.phoneNumber){
        signupDTO.phoneNumber=encryption(signupDTO.phoneNumber)
      }
    //send OTP
      const otp = generateOTP()
    //send Email
    await this.mailProvider.send(signupDTO.email,"confirm email",`<p> your otp to verify account is ${otp}</p>`)
    //save otp in cash
     await setIntoCache(`${signupDTO.email}:otp`,otp,3*60)
    // create user into redis
     await setIntoCache(signupDTO.email,JSON.stringify(signupDTO),3*14*60*60)
      
    }
   async verifyAccount(verifyAccountDTO:VerifyAccountDTO){
        //get data from Cache
        const userData = await getFromCache(verifyAccountDTO.email)
        if(!userData){throw new NotFoundExcepation("user not found") }
        //get otp
        const otp = await getFromCache(`${verifyAccountDTO.email}:otp`)
        if(!otp){throw new BadRequestExcepation("expire otp")}
        //verify otp
        if(otp != verifyAccountDTO.otp){
            throw new BadRequestExcepation("invalid otp")
        }
        //convert to real user
       await this.userRepository.create(JSON.parse(userData))
       //deleted otp & user from cache
       await deleteFromCache(`${verifyAccountDTO.email}:otp`)
       await deleteFromCache(verifyAccountDTO.email)

    }
    // forgetPassword
   async sendOTP(sendOtpDTo:SendOtpDTO){
        //check email existance into DB
        const userExistIntoDB = await this.userRepository.getOne({email:sendOtpDTo.email})
        //check email existace into cache
        const userExistIntoChace=await getFromCache(sendOtpDTo.email)
        //if user not found
        if(!userExistIntoChace && !userExistIntoDB){
            throw new NotFoundExcepation("user not found , please signup")
        }
        //check already has a valid otp
        const otpExist= await getFromCache(`${sendOtpDTo.email}:otp`)
        if(otpExist){
            throw new BadRequestExcepation("already have valid otp")
        }
        //genreate new otp 
        const otp = generateOTP();
       //send mail
        await this.mailProvider.send(sendOtpDTo.email,"confirm email",`<p> your otp to verify account is ${otp}</p>`)
        //save in cache
        await setIntoCache(`${sendOtpDTo.email}:otp`,otp,3*60)
    }
   async  resetPassword(resetPasswordDOT:ResetPasswordDOT){
        //check email exist
        const userExist=await this.userRepository.getOne({email:resetPasswordDOT.email})
        if(!userExist){throw new NotFoundExcepation("user not found")}
        //check otp valid
        const otp= await getFromCache(`${resetPasswordDOT.email}:otp`)
        if(otp != resetPasswordDOT.otp){throw new BadRequestExcepation("invalid otp")}
        //hashed password
        resetPasswordDOT.newPassword= await hash(resetPasswordDOT.newPassword)
        //update password
        await this.userRepository.updateOne(
            {email:resetPasswordDOT.email},
            {password:resetPasswordDOT.newPassword})
        await deleteFromCache(`${resetPasswordDOT.email}:otp`);    
    }
   async login(loginDOT:LoginDOT){
      // check userExist
      const userExist =await this.userRepository.getOne({email:loginDOT.email})
          if(!userExist){throw new NotFoundExcepation("user not found")}
          //comper password
          const match=await compaer(loginDOT.password,userExist.password)
          if(!match){throw new UnAutorizedExcepation('Invalid credentials')}
          
          userExist.phoneNumber=decryption(userExist.phoneNumber as string)
           const accessToken =  generateAccessToken({email:loginDOT.email,sub:userExist._id.toString()})
           const refresgToken =  generateRefreshToken({email:loginDOT.email,sub:userExist._id.toString()})
           if(loginDOT.FCM){
          await  this.cacheProvider.addToSet(`${userExist._id.toString()}FCM`,loginDOT.FCM)
           }
           return{accessToken,refresgToken}
    }
    /**
     * @param userId from accessToken
     * @param fcm from FE */
    async logout(userId:string,fcm:string){
      await this.cacheProvider.rmSet(`${userId}FCM`,fcm)
    }
}
export default new AuthService(userRepo,nodemailerProvider,redisCacheProvider)