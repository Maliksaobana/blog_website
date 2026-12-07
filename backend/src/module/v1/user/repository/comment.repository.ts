import { injectable } from "tsyringe";
import { CBaseRepository } from "../../../../shared/repository/base.repository";
import { prisma } from "../../../../shared/client/prisma";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";

@injectable()
export class CCommentRepository extends CBaseRepository {
    constructor(){
        super(prisma.comments)
    }

    async ACreateComment(data:ObjectLiteral,blogID:string|number,userID:string|number) {
        return await this.ACreateData(data)
    }

    async AUpdateComment(data:ObjectLiteral,id:string){
        return await this.AUpserDataModel(id,data,data)
    }

    async ADeleteComment(id:string) {
        return await this.ADeleteContent(id)
    }
}