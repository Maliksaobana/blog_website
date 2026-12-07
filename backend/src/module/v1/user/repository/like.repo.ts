import { injectable } from "tsyringe";
import { prisma } from "../../../../shared/client/prisma";

@injectable()
export class CLikes {
    async ALikeBlog(){
        return await prisma.blogLikes.findMany()
    }
}