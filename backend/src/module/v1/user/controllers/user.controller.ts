import type { Request, Response} from "express"
import { injectable } from "tsyringe";
import UserService from "../service/user.service";


@injectable()
export class UserControllers {
    constructor(
        private readonly userService: UserService
    ){}

    async logInNewUser(req:Request,res:Response) {            

        const newUser = await this.userService.createNewUser(req)

        res.status(201).json({
            status: 201,
            message: "congratulation for joining us on this journey",
            ...newUser
        })
    }

    async logInExistingUser(req:Request,res:Response) {
            
        const userInfo = await this.userService.logInUser(req)

        res.status(200).json({
            success: 200,
            message: "welcome back on this adventure",
            ...userInfo
        })
    }


    async getUserData(req:Request,res:Response) {
        const userProfile = await this.userService.getUserProfile(req)

        res.status(200).json({
            success: 200,
            message: "welcome adventurer",
            body: { ...userProfile }
        })
    }

    
    async changePassword(req:Request,res:Response) {
        await this.userService.editUserPassword(req)

        res.status(200).json({
            status: 200,
            message: "successfully changed password"
        })
    }
}