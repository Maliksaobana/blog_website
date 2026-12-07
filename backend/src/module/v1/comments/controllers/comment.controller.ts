import { injectable } from "tsyringe";
import { Request, Response } from "express"
import CommentService from "../service/comments.service";

@injectable()
export default class CommentController {
    constructor(private readonly commentService: CommentService) {}

    async createComment(req:Request,res:Response) {
        const comment = await this.commentService.CreateComment(req)

        res.status(201).json({
            status: 201,
            message: "Thank you for your feedback",
            body: comment
        })
    }

    async updateComment(req:Request,res:Response) {
        const commentID = Number(req.query.id) || Number(req.params.id)
        const updatedComment = await this.commentService.UpdateComment(commentID,req.body)

        res.status(200).json({
            status: 200,
            message: "Comment updated successfully",
            body: updatedComment
        })
    }

    async getAllComments(req:Request,res:Response) {
        const comments = await this.commentService.GetCommentForBlog(req,{
            userWhoCommentedKey: true
        })

        res.status(200).json({
            status: 200,
            message: "Viewing all comments",
            body: comments
        })
    }

    async deleteComment(req:Request,res:Response) {
        const commentId = Number(req.query.id || req.params.id)
        const actionFeedback = await this.commentService.DeleteComment(commentId)

        res.status(200).json({
            status: 200,
            message: `The comment was ${actionFeedback} successful`
        })
    }
}