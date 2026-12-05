import { ERROR_DETAILS } from '../constants.js'
export class AppError extends Error {
    constructor(
        type,
        issues = [],
        message = ERROR_DETAILS[type]?.message || 'A error has ocurred',
        statusCode = null
    ) {
        super(message)
        this.name = 'AppError'
        this.type = type
        this.issues = issues
        this.statusCode = statusCode || ERROR_DETAILS[type]?.statusCode || 500
    }
}
