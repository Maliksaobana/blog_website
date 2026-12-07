import { injectable } from "tsyringe";
import { prisma } from "../../../../shared/client/prisma";
import { CBaseRepository } from "../../../../shared/repository/base.repository";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";


@injectable()
export class CBlogRepository extends CBaseRepository {
    constructor() {
        super(prisma.blogPost)
    }

    async ACreateBlogPost(blog:ObjectLiteral) {
        return await this.ACreateData(blog)
    }

    async AFindBlogExist(id:number,inclide:ObjectLiteral = {}) {
        return await this.AFindUniqueDataByID(id)
    }

    async AfindBlog(title:ObjectLiteral = {}) {
        return await this.AFindDataFirst({title})
    }

    async ADeleteBlogPost(id:string|number) {
        return await this.ADeleteContent(id)
    }

    async AUpdateBlogPost(id:string|number,newUpdate:ObjectLiteral = {}) {
        return await this.AUpdateDataModel(newUpdate,id)
    }

    async AFindAllBlogs(limit:number = 10,pageNumber:number = 1,include:ObjectLiteral = {},omit:ObjectLiteral = {}) {
        return await this.AFindAll(limit,pageNumber,undefined,include,omit)
    }

    async AFindBlogByCreator(limit:number = 10 ,pageNumber:number = 1) {
        return await this.AFindAll(limit,pageNumber)
    }

    async AGetAParticularBlogPost(id:string) {
        return await this.AFindUniqueDataByID(id)
    }
}