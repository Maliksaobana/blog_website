import { Request, Response } from "express";
import { GenreService } from "../service/genre.service";
import { GENRE } from "../../../../generated/prisma/enums";
import { injectable } from "tsyringe";


@injectable()
export class GenreController {
    constructor(private genreService: GenreService){}

    async getAllBlogByGenre(req:Request,res:Response) {
        const blogs = await this.genreService.getAllBlogByGenre()
        res.status(200).json({
            status: "success",
            data: blogs
        })
    }

    async getAllBlogsRelatedToAParticularGenre(req:Request<{},{},{},{genre:GENRE,page:number,limit:number}>,res:Response) {
        let { genre,page,limit } = req.query

        let [ pageNumber, limitCount ] = [1,10]

        if(!page) {
            page = pageNumber
        }

        if(!limit) {
            limit = limitCount
        }

        const blogs = await this.genreService.getBlogByGenre(genre,Number(page),Number(limit))

        res.status(200).json({
            status: "retrived all genre blog",
            data: blogs
        })
    }
}