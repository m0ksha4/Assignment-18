import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET, JWT_EXPIRE, SECRET_REFRESH } from "../../config";
 export function generateAccessToken(payload:any){
    jwt.sign(payload,ACCESS_TOKEN_SECRET,{expiresIn:"1h"})
 }
  export function generateRefreshToken(payload:any){
    jwt.sign(payload,SECRET_REFRESH,{expiresIn:'1y'})
 }