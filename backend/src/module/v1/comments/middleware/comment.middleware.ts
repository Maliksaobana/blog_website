import { NextFunction, Request, Response } from "express";
import { prisma } from "../../../../shared/client/prisma";
import UserError from "../../user/error/user.error";

const isCommenterOrAdmin = async (req:Request,res:Response,next:NextFunction)  => {
    const commentID = Number(req.query.id || req.params.id)
    try {
        const getCommentDetails = await prisma.comments.findFirst({
            where: { id : commentID}
        })

        if(!getCommentDetails) throw new Error("/no such comments found with the ID")

        if(req.user?.id !== getCommentDetails?.userWhoCommented || req.user?.role !== "ADMIN") throw new UserError("Unauthorised operation, contact admin for support", 401)

        next()
    } catch (e:any) {
        next(e)
    }
}

export default isCommenterOrAdmin