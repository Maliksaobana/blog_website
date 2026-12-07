import { injectable } from "tsyringe";
import { prisma } from "../../../../shared/client/prisma";
import { GENRE, SUBGENRE } from "../../../../generated/prisma/enums";
import { ObjectLiteral } from "../../../../shared/types/object-literal.types";

@injectable()
export default class GenreRepository {

    async findGenreByName(genre?:GENRE,include:ObjectLiteral = {}){
        return prisma.blogGenre.findFirst({ where: { genre }, include })
    }

    async getAllGenres(include:ObjectLiteral={}) {
        return prisma.blogGenre.findMany({ include })
    }
}