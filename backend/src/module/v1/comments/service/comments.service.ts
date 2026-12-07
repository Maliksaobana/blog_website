import { injectable } from "tsyringe";
import { Request } from "express";
import CommentRepository from "../repository/comment.repository";
import BlogError from "../../blog/error/blog.error";
import UserError from "../../user/error/user.error";
import { prisma } from "../../../../shared/client/prisma";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";


@injectable()
export default class CommentService {
    constructor( private readonly commentRepository: CommentRepository) {}

    async CreateComment(req:Request) {
        const userID = this.getUserId(req)
        const blogID = this.getBlogIdFromRequest(req)

        const newComment = await this.commentRepository.MakeCommentOnPost({
            blogCommentedOnKey: {
                connect: {
                    id: blogID
                }
            },
            userWhoCommentedKey: {
                connect: {
                    id: userID
                }
            }
            ,...req.body
        })

        return newComment
    }

    async UpdateComment(id:number,comment:ObjectLiteral = {}) {
        const commentUpdate = await this.commentRepository.UpdateComment(id, {...comment})

        return commentUpdate
    }

    async GetCommentForBlog(req:Request,include:ObjectLiteral = {}) {
        const blogID:number = this.getBlogIdFromRequest(req)

        const comments = await this.commentRepository.GetAllComments(blogID,include)

        return comments
    }

    async DeleteComment(id:number) {
        await prisma.$transaction(async (tx) => {
            await tx.comments.update({
                where: { id },
                data: {
                    userWhoCommentedKey: {
                        disconnect: { id }
                    },
                    blogCommentedOnKey: {
                        disconnect: { id }
                    }
                }
            })

            await this.commentRepository.DeleteComments(id)
        })

        return "Deleted"
    }


    private getBlogIdFromRequest(req:Request) {
        const blogID = req.query.id || req.params.id

        if(!blogID) throw new BlogError("No id found in the request",400)

        return Number(blogID)
    }

    private getUserId(req:Request) {
        const userID = req.user?.id

        if(!userID) throw new UserError("No user found")
        
        return Number(userID)
    }
}