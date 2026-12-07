import { NextFunction } from "express";

// write a function that will validate the joi schemas and return the validated data

export default async function validateSchema(schema:any,data:any,next:NextFunction): Promise<void> {
    try{
        const { error } =  schema.validate(data, { abortEarly: false });

        if( error ) throw new Error(`error validating schema: ${error.message}`)

        next()
    }catch(error:any){
        next(error)
    }

}