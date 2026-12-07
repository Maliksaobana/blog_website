import MainError  from "../../../../shared/error/base.error.repo";

export default class UserError extends MainError {
    constructor(message:string,statusCode:number = 404) {
        super(message,statusCode);
    }
}

