import express from 'express'
import { userController } from '../controllers/datacontrollers'
userController
const routes=express.Router()

routes.post("/user",userController)

export default parthiAuth;