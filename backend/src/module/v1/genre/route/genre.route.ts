import { container } from "tsyringe";
import { GenreController } from "../controller/genre.controller";
import { NextFunction, Router,Request,Response } from "express";
import { GENRE } from "../../../../generated/prisma/enums";

const genreController = container.resolve(GenreController)

const genreRouter = Router();


genreRouter.get("/",(req:Request, res:Response, next:NextFunction) => genreController.getAllBlogByGenre(req,res).catch((e)=> next(e)))

/**
 * get all blogs by a particular genre using the request query
 */

genreRouter.get("/genre",(req:Request<{},{},{},{genre:GENRE,page:number,limit:number}>,res:Response,next:NextFunction)=> genreController.getAllBlogsRelatedToAParticularGenre(req,res).catch((e) => next(e)))



export default genreRouter