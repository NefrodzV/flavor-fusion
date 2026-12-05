import { ERROR_TYPES } from '../constants'
export class AppError extends Error {
    constructor(
        type,
        issues = [],
        message = ERROR_TYPES(type)?.message || 'A error has ocurred',
        statusCode = null
    ) {
        super(message)
        this.name = 'AppError'
        this.type = type
        this.issues = issues
        this.statusCode = statusCode || ERROR_TYPES[type] || 500
    }
}
