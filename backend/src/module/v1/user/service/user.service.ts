import { config } from "dotenv"
import { Request } from "express";
import * as bcrypt from "bcrypt";
import jwt,{ SignOptions } from "jsonwebtoken"
import { CUserRepository } from "../repository/user.repository";
import { prisma } from "../../../../shared/client/prisma";
import UserError from "../error/user.error";
import { injectable } from "tsyringe";

config()

@injectable()
export default class UserService {
    constructor(private readonly userRepository: CUserRepository) {}


    async createNewUser(req:Request) {
        const userAlreadyExist = await this.userRepository.AFindUserByEmail(req.body.email!)

            
        if(userAlreadyExist) throw new UserError("User with the email already exits",400)
           
        const hashedPassword = await this.hashPassword(req.body.password!)


        const { password, ...userInfo} = await prisma.$transaction(async (tx) => {
            const createNewUser = await this.userRepository.ACreateUser({
                ...req.body,
                password: hashedPassword
            });

            await tx.userPrefrences.create({
                data: {
                    userDetailsKey: {
                        connect: {
                            id: createNewUser.id
                        }
                    }
                }
            })

            return createNewUser
        });

        const body = { ...userInfo }
        const token = this.signToken(userInfo.id,"access")
        const cacheToken = this.signToken(userInfo.id,"cache",process.env.JWT_CACHE_SECRET!,"15m")

        return { body, token, cacheToken }
    }


    async logInUser(req:Request) {
        const userExist = await this.userRepository.AFindUserByEmail(req.body.email!)

        if(!userExist) throw new UserError("No user with existing email",401)

        const checkPassword = await this.comparePassword(req.body.password,userExist.password)

        if(!checkPassword) throw new UserError("wrong password,try again",400)

        const { password, ...userInfo} = userExist

        const body = { ...userInfo }
        const token = this.signToken(userInfo.id,"access",process.env.JWT_SECRET!)
        const cacheToken = this.signToken(userInfo.id,"cache",process.env.JWT_CACHE_SECRET!)

        return { body, token, cacheToken }
    }

    async getUserProfile(req:Request) {
        const getUserProfile = await this.userRepository.AFindUserByEmail(req.user!.email)

        if(!getUserProfile) throw new UserError("User with the email doesn't exist, check email and try again",400)
        
        const userProfile = await prisma.user.findFirst({
            where: { email: getUserProfile.email },
            include: {
                userPrefrences: {
                    omit: {
                        id: true,
                        userDetails: true
                    }
                },
                UserProfileKey: true
            },
            omit: {
                password: true
            }
        })

        return userProfile
    }

    async editUserPassword(req:Request) {
        return await prisma.user.update({
            where: { email: req.body.email },
            data: {
                password: req.body.password
            }
        })
    }


    private signToken(userId:string,type:string,secret:string= process.env.JWT_SECRET!,expiresIn: SignOptions["expiresIn"] = "1h" ):string {
        return jwt.sign({ id: userId, type: type }, secret, { expiresIn })
    }

    private async comparePassword(userInputPassword:string,userDatabasePassword:string) {
        return await bcrypt.compare(userInputPassword,userDatabasePassword)
    }

    private async hashPassword(password:string){
        const salt = await bcrypt.genSalt(10)
        const passwordHashed = await bcrypt.hash(password,salt)

        return passwordHashed
    }
}