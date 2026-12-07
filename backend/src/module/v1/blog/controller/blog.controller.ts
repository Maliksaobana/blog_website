import { Request, Response } from "express";
import { injectable } from "tsyringe";
import { prisma } from "../../../../shared/client/prisma";
import BlogService from "../service/blog.service";

@injectable()
export class CBlogController {
    constructor( private readonly blogService: BlogService) {}

    async CreateBlogPost(req:Request,res:Response) {
        const newBlogPost = await this.blogService.createBlogPost(req)
        // TODO need to complete this code
        res.status(201).json({
            status: 201,
            message: "Blog post created successfully",
            data: newBlogPost
        })
    }

    async GetAllBlogs(req:Request,res:Response) {
        const blogPosts = await this.blogService.getAllBlogPosts(req)

        res.status(200).json({
            status: 200,
            message: "Showing all blog posts",
            data: blogPosts
        })
    }

    async DeleteBlogPost(req:Request,res:Response) {
        await this.blogService.deleteBlogPost(req)

        res.status(200).json({
            status: 200,
            message: "Blog post deleted successfully"
        })
    }

    async GetAParticularBlogPost(req:Request,res:Response) {
        const blog = await this.blogService.getSpecificBlogPost(req)


        res.status(200).json({
            status: 200,
            message: "Blog post retrived successfully",
            body: blog
        })
    }

    async UpdateBlogPost(req:Request,res:Response) {
        const updateBlog = await this.blogService.updateBlogDetails(req)

        res.status(201).json({
            status: 201,
            message: "Blog updated successfully",
            body: updateBlog
        })
    }
}

