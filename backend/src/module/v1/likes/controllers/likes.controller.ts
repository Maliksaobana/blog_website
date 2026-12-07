import { injectable } from "tsyringe";
import { Request, Response } from "express";
import LikeService from "../service/like.service";

@injectable()
export default class LikesController {
    constructor(private readonly likeService:LikeService) {}

    async likeBlogPost(req:Request,res:Response) {
        const liked = await this.likeService.LikeAPost(req)

        res.status(201).json({
            status: 201,
            body: liked
        })
    }

    async unlikeABlogPost(req:Request,res:Response) {
        const unlike = await this.likeService.UnlikeAPost(req)

        res.status(200).json({
            status: 200,
            body: unlike
        })
    }

    async getAllLikesForBlog(req:Request,res:Response) {
        const allLikesForBlog = await this.likeService.GetAllLikes(req)

        res.status(200).json({
            body: allLikesForBlog
        })
    }
}