import { injectable } from "tsyringe";
import LikeRepository from "../repository/likes.repository";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";
import UserError from "../../user/error/user.error";
import BlogError from "../../blog/error/blog.error";

@injectable()
export default class LikeService {
    constructor(private readonly likeRepository: LikeRepository) {}

    async LikeAPost(obj:ObjectLiteral){
        const getUserIDFromRequest = this.getUserID(obj.user)
        const getBlogIdfromRequest = this.getBlogPostID(obj.query || obj.params)

        const postLiked = await this.likeRepository.likeAPost(getUserIDFromRequest,getBlogIdfromRequest)

        return postLiked
    }

    async UnlikeAPost(obj:ObjectLiteral) {
        const getUserIDFromRequest = this.getUserID(obj.user)
        const getBlogIdfromRequest = this.getBlogPostID(obj.query || obj.params)
        const unlikePost = await this.likeRepository.unlikeAPost(getUserIDFromRequest,getBlogIdfromRequest)

        return unlikePost
    }

    async GetAllLikes(obj:ObjectLiteral) {
        const getBlogIdfromRequest = this.getBlogPostID(obj.query || obj.params)
        const getTotalLikes = await this.likeRepository.getLikesForPost({
            likedPost: getBlogIdfromRequest
        })

        return getTotalLikes
    }

    private getUserID({ id }: { id:number|string }):number {
        const userID = id

        if(!userID) throw new UserError("No user Id found",400)

        return Number(userID)
    }

    private getBlogPostID({ id } : { id:number|string}):number {
        const blogID = id

        if(!blogID) throw new BlogError("No blog id found in request")

        return Number(blogID)
    }
}