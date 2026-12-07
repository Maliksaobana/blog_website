import { container } from "tsyringe";
import LikesController from "../controllers/likes.controller";
import { Router } from "express";
import { userMiddleware } from "../../user/middleware/logIn.middleware";
import likeMiddleware from "../middleware/like.middleware";
import rebindTheThisToTheClass from "../../../../shared/client/class.this.rebind";


const likeRouter = Router();

const likeController = container.resolve(LikesController);


// * get total likes for a particular blog post
// * passes the blog id as either query or params
likeRouter.get("/blog/likes",rebindTheThisToTheClass(likeController.getAllLikesForBlog,likeController));


// * like a particular blog
// * passing the blog id as params or query
// * userr who liked is taken from the middleware
likeRouter.post("/blog",userMiddleware,rebindTheThisToTheClass(likeController.likeBlogPost,likeController));


// * unlike the blog post
// * making sure the user who liked post is the same as the current user unliken the post
// * admin cannot unlike a post for another user
// * unlike deleting a comment
// ! create a like middleware to check if the user unliken the post is the same
// ! also if the user has already liked the post before
likeRouter.delete("/blog/delete",userMiddleware,likeMiddleware,rebindTheThisToTheClass(likeController.unlikeABlogPost,likeController));


export default likeRouter
