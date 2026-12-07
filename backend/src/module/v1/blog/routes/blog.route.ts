import { Router, Request, Response, NextFunction } from "express"
import { container } from "tsyringe";
import { CBlogController } from "../controller/blog.controller";
import validateSchema from "../../../../shared/schema/validation.schema";
import { blogSchema, blogUpdateSchema } from "../schema/schema.blog";
import { userMiddleware, onlyCreatorAndAdmin } from "../../user/middleware/logIn.middleware";
import isActualCreator from "../middleware/blog.middleware";
import rebindTheThisToTheClass from "../../../../shared/client/class.this.rebind";


const blogRouter = Router()

const blogController = container.resolve(CBlogController)

const handleBlogValidationSchema = (req:Request,res:Response,next:NextFunction) => validateSchema(blogSchema,req.body,next)

const handleBlogUpdateSchemaValidation = (req:Request,res:Response,next:NextFunction) => validateSchema(blogUpdateSchema,req.body,next)


// * create a new blog
blogRouter.post("/blog/create",userMiddleware,handleBlogValidationSchema,rebindTheThisToTheClass(blogController.CreateBlogPost,blogController))

// * get all blog posts
blogRouter.get("/blogs",rebindTheThisToTheClass(blogController.GetAllBlogs,blogController))

// * get a particular blog post
blogRouter.get("/post",rebindTheThisToTheClass(blogController.GetAParticularBlogPost,blogController))

// * edit a particular blog post
// * by creator and admin only

blogRouter.patch("/blog/:id",userMiddleware,onlyCreatorAndAdmin,isActualCreator,handleBlogUpdateSchemaValidation,rebindTheThisToTheClass(blogController.UpdateBlogPost,blogController))

// * delete a blog post
// * admin and creator only
blogRouter.delete("/blogpost",userMiddleware,onlyCreatorAndAdmin,isActualCreator,rebindTheThisToTheClass(blogController.DeleteBlogPost,blogController))


export default blogRouter