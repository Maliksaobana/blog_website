import { Router, NextFunction, Request, Response } from "express";
import { userMiddleware } from "../../user/middleware/logIn.middleware";
import { container } from "tsyringe";
import CommentController from "../controllers/comment.controller";
import isCommenterOrAdmin from "../middleware/comment.middleware";
import rebindTheThisToTheClass from "../../../../shared/client/class.this.rebind";
import commentSchema from "../schema/comment.schema";
import validateSchema from "../../../../shared/schema/validation.schema";


const commentController = container.resolve(CommentController)

const commentRouter = Router()

const handleComment = (req:Request,res:Response,next:NextFunction) => validateSchema(commentSchema,req.body,next).catch((e) => next(e))

commentRouter.get("/blog/comments",rebindTheThisToTheClass(commentController.getAllComments,commentController))

commentRouter.post("/comment",userMiddleware,handleComment,rebindTheThisToTheClass(commentController.createComment,commentController))

commentRouter.patch("/comment/:id",userMiddleware,handleComment,isCommenterOrAdmin,rebindTheThisToTheClass(commentController.updateComment,commentController))

commentRouter.delete("/comment",userMiddleware,isCommenterOrAdmin,rebindTheThisToTheClass(commentController.deleteComment,commentController))

export default commentRouter