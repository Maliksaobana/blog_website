import { ObjectLiteral } from "../types/object-literal.types";
import { Prisma } from "../../generated/prisma/client"



export class CBaseRepository {
    private readonly model: {
        findUnique: Function;
        create: Function;
        findFirst: Function;
        update: Function;
        findMany: Function;
        delete: Function;
        upsert: Function;
        count: Function;
    }

    constructor(model) {
        this.model = model
    }

    async ACreateData(data:ObjectLiteral,tx?:Prisma.TransactionClient): Promise<any>{
        const client = (tx ?? this.model) as typeof this.model;
        return client.create({ data })
    }

    async AFindDataFirst(where:ObjectLiteral, include: ObjectLiteral = {}):Promise<any> {
        return this.model.findFirst({ where, include })
    }

    async AFindUniqueDataByID(id:string|number,include:ObjectLiteral = {}):Promise<any> {
        return this.model.findUnique({ where: { id }, include })
    }

    async AFindAll(limit:number,page:number,where:ObjectLiteral={},include:ObjectLiteral= {},omit:ObjectLiteral= {})
    : Promise<{items:any[],totalItems:number,totalPages:number,page:number}>
    {
        const skip = (page - 1) * limit
        const [items, totalItems] = await Promise.all(
            [this.model.findMany({ where, include, omit , skip , take: limit  }), this.model.count({ where })]
        )
        return {
            items,
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            page
        }
    }

    async ADeleteContent(id:string|number) {
        return this.model.delete({ where: { id } })
    }

    async AUpdateDataModel(data:ObjectLiteral,id:string|number,tx?:Prisma.TransactionClient):Promise<any> {
        const client = (tx ?? this.model) as typeof this.model;
        return client.update({ where: { id }, data })
    }

    async AUpserDataModel(id:string|number,create:ObjectLiteral= {},update:ObjectLiteral={},tx?:Prisma.TransactionClient): Promise<any> {
        const client = (tx ?? this.model) as typeof this.model
        return client.upsert({where: { id },update,create})
    }
}