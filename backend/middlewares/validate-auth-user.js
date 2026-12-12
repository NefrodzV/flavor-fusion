import { env } from '../config/env.js'
import { AppError, ERROR_TYPES } from '../errors/app-error.js'
import { NotAuthenticatedError } from '../errors/not-authenticated-error.js'
import * as tokenService from '../services/token-service.js'

export async function validateAuthToken(req, _res, next) {
    const authToken = req.cookies.flavor_fusion_session
    const payload = await tokenService.verify(authToken, env.jwtSecret)
    if (!payload) {
        next(new AppError(ERROR_TYPES.NOT_AUTHENTICATED))
    }
    req.user = { id: payload.userId }
    next()
}
