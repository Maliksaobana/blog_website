import Joi from "joi";

const blogSchema = Joi.object({
    title: Joi.string().required(),
    blogContent: Joi.string().required(),
    subTitle: Joi.string().max(15000),
    coverImage: Joi.string().uri(),
    genre: Joi.array().items(Joi.string()).required(),
    subGenre: Joi.array().items(Joi.string())
})

const blogUpdateSchema = Joi.object({
    title: Joi.string(),
    blogContent: Joi.string(),
    subTitle: Joi.string().max(15000),
    coverImage: Joi.string().uri(),
})

export { blogSchema, blogUpdateSchema }