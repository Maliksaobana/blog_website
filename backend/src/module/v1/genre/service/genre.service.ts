import { injectable } from "tsyringe";
import { GENRE } from "../../../../generated/prisma/enums";
import { prisma } from "../../../../shared/client/prisma";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";
import GenreError from "../error/genre.error";
import GenreRepository from "../repository/genre.repository";


@injectable()
export class GenreService {
    constructor(
        private readonly genreRepository: GenreRepository
    ){}

    /**
     * @description Get all blogs by genre
     * * the situation am picturing is the instance where a user calls the endpoint all list of 
     * * the genre shows
     * ! the issue is hwo many times will the call be made to the database to get all the blogs for each genre
     * ! when a user search, it should be by query and not by parameter, 
     * ! so the user can search for a genre and get all the blogs related to that genre
     */
    async getAllBlogByGenre() {
        const blogs = await this.genreRepository.getAllGenres()

        if(!blogs) throw new GenreError("Error getting genre for blogs")

        return blogs
    }

    /**
     * @description Get all blogs by genre
     * * the situation am picturing is the instance where a user calls the endpoint all list of 
     * * the genre shows by the user search query.
     */
    async getBlogByGenre(genre:GENRE,page:number = 1,limit:number = 10,include:ObjectLiteral={}) {
        const [blogs,totalBlogs] = await prisma.$transaction(async (tx) => {
            const genreName = await this.genreRepository.findGenreByName( genre )

            if(genreName?.genre) throw new GenreError("no genre with such name found, check again")

            const skip = (page - 1) * limit
            const [ blogs, totalBlogs ] = await Promise.all(
                [   tx.blogPost.findMany({
                    where: { genre: { some: { genre: genreName!.genre} } },
                    skip,
                    take: limit
                }),
                    tx.blogPost.count({ where: {
                        genre: { some : { genre: genreName!.genre }
                    } }})]
            )

            return [ blogs,totalBlogs ]

        })

        return {
            genre,
            blogs,
            totalBlogs,
            totalPAges: Math.ceil(totalBlogs/limit),
            page
        }
    }

}