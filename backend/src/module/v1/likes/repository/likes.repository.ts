import { injectable } from "tsyringe";
import { prisma } from "../../../../shared/client/prisma";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";

interface LikeInterface {
    likeAPost(likedUser:number,likedPost:number): Promise<any>;
    getLikesForPost(where:ObjectLiteral): Promise<number>;
    unlikeAPost(likedUser:number,likedPost:number): Promise<any>;
}


@injectable()
export default class LikeRepository implements LikeInterface {
    async likeAPost(likedUser:number,likedPost:number): Promise<any> {
        return await prisma.blogLikes.create({
            data: {
                likedUserKey: { connect: { id: likedUser} },
                likedPostKey: { connect: { id: likedPost }}
            }
        })
    }

    async unlikeAPost(likedUser:number,likedPost:number): Promise<any> {
        return await prisma.$transaction(async (tx) => {
            await tx.blogLikes.update({
                where: { likedUser_likedPost: {
                    likedPost: likedPost,
                    likedUser: likedUser
                }},
                data: {
                    likedUserKey: {
                        disconnect: { id: likedUser }
                    },
                    likedPostKey: {
                        disconnect: { id: likedPost }
                    }
                }
            })

            await prisma.blogLikes.delete({ where: { likedUser_likedPost: {
                likedUser,
                likedPost
            }}})
        })
        
    }

    async getLikesForPost(where:ObjectLiteral = {}): Promise<number> {
        const totalItems = await prisma.blogLikes.count({ where })

        return totalItems
    }
}