import { Request, Response ,NextFunction } from "express"
import { prisma } from "../../../../shared/client/prisma"
import BlogError from "../error/blog.error"

async function isActualCreator(req:Request,res:Response,next:NextFunction) {
    try {
        const { id } = req.query

        const blogId = Number(id)
        const getBlogDetails = await prisma.blogPost.findFirst({
            where: { id : blogId }
        })

        if(!getBlogDetails) throw new Error("No blog found check again")

        if((req.user?.id !== getBlogDetails.blogCreator) || req.user.role !== "ADMIN") {
            throw new BlogError("Not authorised for action",401)
        } 

        next()
    } catch (err:any) {
        next(err) 
    }
}


export default isActualCreator