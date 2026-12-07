import { Response, Request, NextFunction, Router } from "express";
import { container } from "tsyringe";
import { UserControllers } from "../controllers/user.controller";
import { userMiddleware } from "../middleware/logIn.middleware";
import validateSchema from "../../../../shared/schema/validation.schema";
import { userSignUp, userLogin } from "../schema/userSchema";
import rebindTheThisToTheClass from "../../../../shared/client/class.this.rebind";

const userController = container.resolve(UserControllers)



const authRouter = Router()

const handleSignUpSchema = (req:Request,res:Response,next:NextFunction) => validateSchema(userSignUp,req.body,next).catch((e) => next(e));

const handleLogInSchema = (req:Request,res:Response,next:NextFunction) => validateSchema(userLogin,req.body,next).catch((e) => next(e));


// sign up new user
authRouter.post("/signup",handleSignUpSchema,rebindTheThisToTheClass(userController.logInNewUser,userController))


// login existing user
authRouter.post("/login",handleLogInSchema,rebindTheThisToTheClass(userController.logInExistingUser,userController))

// get user data
authRouter.get("/user", userMiddleware,rebindTheThisToTheClass(userController.getUserData,userController))


// change user password
/** 
 * forget password
 */

authRouter.patch("/passwordreset",rebindTheThisToTheClass(userController.changePassword,userController))


export default authRouter