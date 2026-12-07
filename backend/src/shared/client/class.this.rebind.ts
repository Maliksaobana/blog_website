import { NextFunction, Request, Response } from "express"

// A refractured function to make the work neater
// a function to call instead of the long pattern, by just adding the resolved container
// and the controller it represent.


const myShortFunctionToCall = (classObject:any) => (req:Request,res:Response,next:NextFunction) =>  classObject(req,res).catch((e:any)=> next(e))


// the class was called having the THIS function. the THIS in the function will always return undefined
// since the THIS is not globally scoped
// so this bind the THIS back to the class

const rebindTheThisToTheClass = (objectToBind:any,binder:any) => myShortFunctionToCall(objectToBind.bind(binder))

export default rebindTheThisToTheClass