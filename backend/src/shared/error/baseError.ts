import { NextFunction, Request, Response } from "express";
import MainError from "./base.error.repo";

export default function BaseError(err:any,req:Request,res:Response,next:NextFunction) {
    const statusCode = err?.statusCode || 503
    const isInternalError = (typeof err?.message === "string" 
        && 
            (err.message.includes("invocation in") || (err.message.includes("PrismaClient")) || (err.message.includes("Can't reach database"))))

    const isExternalError = (err instanceof MainError && (typeof err.statusCode === "number" && err.statusCode >= 400 && err.statusCode < 500))


    const message = isExternalError && !isInternalError && err.message ? err : err.message;


    res.status(statusCode).json({
        status: statusCode,
        err: message || "something is wrong"
    })
}