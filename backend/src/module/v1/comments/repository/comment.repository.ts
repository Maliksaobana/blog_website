import { injectable } from "tsyringe";
import { prisma } from "../../../../shared/client/prisma";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";


@injectable()
export default class CommentRepository {
    async MakeCommentOnPost(data:any) {
        return await prisma.comments.create({ data })
    }

    // ! check later if this line is needed
    async GetAllComments(id:number, include:ObjectLiteral = {}) {
        const [items,itemsCount] = await Promise.all([
            prisma.comments.findMany({ where: { blogCommentedOn: id }, include }),
            prisma.comments.count({ where: { blogCommentedOn: id} })
        ])

        return {
            items,
            itemsCount
        }
    }

    async DeleteComments(id:number) {
        return await prisma.comments.delete({ where: { id }})
    }

    async UpdateComment(id:number, data:any) {
        return await prisma.comments.update({
            where: { id },
            data
        })
    }
}