import { Request } from "express";
import { container, injectable } from "tsyringe";
import { prisma } from "../../../../shared/client/prisma";
import { CBlogRepository } from "../repository/blog.repository";
import UserError from "../../user/error/user.error";
import BlogError from "../error/blog.error";
import GenreRepository from "../../genre/repository/genre.repository";
import { GENRE, SUBGENRE } from "../../../../generated/prisma/enums";


/**
 * TODO need to complete the entire blog post service
 * ! check for better methods
 * 
 */

const genreRepository = container.resolve(GenreRepository)


@injectable()
export default class BlogService {
    constructor( private readonly blogRepository: CBlogRepository) {}

    async createBlogPost(req:Request){
        const userID = this.getUserIDFromRequest(req)
        const {genre,subGenre, ...blog} = req.body
        const findBlogExist = await this.blogRepository.AfindBlog({
            contains: blog.title,
            mode: "insensitive"
        })

        /**
         * * create a blog error and attach ✔️
         * ? is this method am using important
         * ! do not settle for this method look for alternatives
         * TODO :
         *  * Add the genres in the database ✔️
         *  * Merge the genres together with the blog to enable search ✔️
         *  ! Need to check genres for blog websites
         *  ? how do i want my blog sites to look like
         */

        if(findBlogExist) throw new BlogError("Blog with the title already exist",401)
        
        const newBlogPost = await prisma.$transaction(async (tx) => {

            const newBlog = await this.blogRepository.ACreateBlogPost({
                ...blog,
                blogCreatorKey: {
                    connect: { id: userID }
                },
                genre: {
                    connectOrCreate: genre.map((genre:GENRE) => ({
                        where: { genre },
                        create: { genre }
                    }))
                },
                subGenre: {
                    connectOrCreate: subGenre.map((genre:SUBGENRE) => ({
                        where: { genre },
                        create: { genre }
                    }))
                }
            })

            await tx.user.update({
                where: { id: userID},
                data: {
                    role: "CREATOR"
                }
            })

            return newBlog
        })

        return newBlogPost
    }

    async deleteBlogPost(req:Request){
        const blogID = this.getBlogIdFromRequest(req)
        
        await prisma.$transaction(async (tx) => {
            const blogDetails = await tx.blogPost.update({
                where : { id: blogID },
                data: {
                    genre: {
                        set: []
                    },
                    subGenre: {
                        set: []
                    }
                }
            })

            await tx.user.update({
                where: { id: blogDetails?.blogCreator},
                data: {
                    createdBlogs: {
                        disconnect: {
                            id: blogID
                        }
                    }
                }
            })

            await this.blogRepository.ADeleteBlogPost(blogID)
        })
        
    }

    async getAllBlogPosts(req:Request) {
        let {page,limit} = req.query

        if(!page) {
            page = "1"
        }

        if(!limit) {
            limit = "10"
        }

        const allBlogPost = await this.blogRepository.AFindAllBlogs(Number(limit),Number(page),{
            genre:true,
            subGenre: true,
            blogCreatorKey: {
                select: {
                    email: true,
                    UserProfileKey: true,
                    role: true
                }
            },
            likes: {
                select: {
                    likedUserKey: {
                        select: {
                            email: true
                        }
                    }
                }
            },
            comments: {
                select: {
                    userWhoCommentedKey: {
                        select: {
                            email: true,
                            id: true
                        }
                    },
                    id: true,
                    Comment: true
                }
            }
        },{
            blogCreator: true
        })

        return allBlogPost
    }

    async getSpecificBlogPost(req:Request) {
        const blogId = this.getBlogIdFromRequest(req)
        const blogPost = await this.blogRepository.AFindBlogExist(blogId,{
            genre: true,
            subGenre: true,
            blogCreatorKey: {
                select: {
                    email: true,
                    UserProfileKey: true,
                    role: true
                }
            }
        })

        return blogPost
    }

    async updateBlogDetails(req:Request) {
        const blogId = this.getBlogIdFromRequest(req)

        const newBlogUpdate = await this.blogRepository.AUpdateBlogPost(blogId,req.body)

        return newBlogUpdate
    }


    /** 
     * * work on extracting id
     */


    private getBlogIdFromRequest(req:Request){
        // * meant to extract the id from either the request params 
        // * or from the query. for the blog ID
        const blogId = req.query.id || req.params.id

        if(!blogId) throw new BlogError("Blog id not found in query")

        return Number(blogId)
    }

    private getUserIDFromRequest(req:Request):number {
        const userId = req.user?.id

        if(!userId) throw new UserError("User ID not found in request",400)
        
        return Number(userId)
    }
}
