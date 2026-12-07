import MainError from "../../../../shared/error/base.error.repo";

export default class GenreError extends MainError {
    constructor(message: string, statusCode: number = 400) {
        super(message, statusCode);
    }
}