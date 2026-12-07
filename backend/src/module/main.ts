import { Router } from "express"
import Routes from "././config/config.route"

const mainRouter = Router()

mainRouter.use("/api/v1",Routes.authRouter)
mainRouter.use("/api/v1",Routes.blogRouter)
mainRouter.use("/api/v1",Routes.genreRouter)
mainRouter.use("/api/v1",Routes.likeRoute)
mainRouter.use("/api/v1",Routes.commentRoute)

export default mainRouter