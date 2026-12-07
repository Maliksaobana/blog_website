import "express"
import { User } from "../../generated/prisma/client"

declare module "express" {
    export interface Request {
        user?: User | null,
        payload?: {
            [key:string]: any
        }
    }
}