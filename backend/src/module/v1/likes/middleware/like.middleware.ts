import { Request, NextFunction } from "express";
import UserError from "../../user/error/user.error";
import { prisma } from "../../../../shared/client/prisma";
import BlogError from "../../blog/error/blog.error";

const likeMiddleware = async (req:Request,_,next:NextFunction) => {
    try {
        const userID:number = Number(req.user?.id)
        const blogID:number = Number(req.query.id || req.params.id)

        if(!userID) throw new UserError("No user ID found",401)
        
        if(!blogID) throw new BlogError("No blog ID found",401)

        const getWhoLikedFromDB = await prisma.blogLikes.findUnique({
            where: { likedUser_likedPost: {
                likedUser: userID,
                likedPost: blogID
            }}
        })

        if(!getWhoLikedFromDB) throw new Error("User havent liked post yet")


        next()
    } catch (err:any) {
        next(err)
    }
}


export default likeMiddleware