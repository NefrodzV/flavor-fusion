import { AppError, ERROR_TYPES } from '../errors/app-error'
import { validateRequiredString } from './validation-helpers'

export function validateMenuItemSlug(req, _res, next) {
    const slug = req.params?.slug

    const issues = []

    validateRequiredString(issues, slug, 'slug', 'Slug id')

    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA))
    }

    next()
}
