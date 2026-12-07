import { config } from "dotenv"
import { Request, Response, NextFunction } from "express"
import  Jwt, {JwtPayload}  from "jsonwebtoken";
import { prisma } from "../../../../shared/client/prisma";
import UserError from "../error/user.error";

config()

interface TokenPayload extends JwtPayload {
  email: string;
  id: number;
}

export const userMiddleware = async (req:Request,res:Response,next:NextFunction) => {
    try {
        const userToken =  req?.headers?.authorization?.startsWith("Bearer") ? req.headers.authorization.split(' ')[1] : ""
        
        if(userToken?.trim() === '') {
            throw new UserError("No valid authorization found",401)
        }

        const verifyToken = Jwt.verify(userToken!,process.env.JWT_SECRET!) as TokenPayload

        req.user = await prisma.user.findUnique({
            where: {
                id: verifyToken.id
            }
        })
        
        next()
    } catch (e:any) {
        next(e)
    }
}

export const userAuthorization = async (req:Request,res:Response,next:NextFunction) => {
    try {
        if(req.user?.role === "USER") {
            throw new UserError("Unauthorized user",401)
        }

        next()
    } catch (e:any) {
        next(e)
    }
}

export const onlyCreatorAndAdmin = async(req:Request,res:Response,next:NextFunction) => {
    try {
        if(req.user?.role === 'MEMBER' || req.user?.role === "USER") {
            throw new UserError("not authorised to perform operation, contact creator",401)
        }
        next()
    } catch (e:any) {
        next(e) 
    }
}