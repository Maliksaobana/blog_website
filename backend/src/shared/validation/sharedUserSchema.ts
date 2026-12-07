import Joi from "joi";

export const userSignUp = Joi.object({
    name: Joi.string().alphanum().min(3).max(150),
    email: Joi.string().email().required(),
    lastname: Joi.string().min(3),
    password: Joi.string().required()
})


export const userLogin = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
})