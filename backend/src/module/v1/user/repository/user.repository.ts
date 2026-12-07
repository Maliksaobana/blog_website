import { injectable } from "tsyringe";
import { CBaseRepository } from "../../../../shared/repository/base.repository";
import { prisma } from "../../../../shared/client/prisma"
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";


@injectable()
export class CUserRepository extends CBaseRepository {
    constructor(){
        super(prisma.user)
    }

    async ACreateUser(reqBody:ObjectLiteral) {
        return await this.ACreateData(reqBody)
    }

    async ADeleteUser(id:string|number){
        return await this.ADeleteContent(id)
    }

    async AFindUserByEmail(email:string){
        return await this.AFindDataFirst({ email })
    }

    async AUpdateUserProfile(newData:ObjectLiteral,userID:string|number) {
        return await this.AUpdateDataModel(newData,userID)
    }

}