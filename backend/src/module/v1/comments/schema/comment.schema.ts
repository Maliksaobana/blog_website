import Joi from "joi";

const commentSchema = Joi.object({
    Comment: Joi.string().min(3).max(2500).required()
})

export default commentSchema