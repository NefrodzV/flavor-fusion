import { AppError, ERROR_TYPES } from '../errors/app-error.js'
import { validateRequiredNumber } from './validation-helpers.js'

export function validateAddCartItem(req, res, next) {
    const rawMenuItemId = req.body?.menuItemId
    const rawQuantity = req.body?.quantity
    const issues = []

    validateRequiredNumber(issues, rawMenuItemId, 'menuItemId', 'Menu item id')
    validateRequiredNumber(issues, rawQuantity, 'quantity', 'Quantity')

    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA, issues))
    }

    req.body.menuItemId = Number(rawMenuItemId)
    req.body.quantity = Number(rawQuantity)
    next()
}

export function validateUpdateItemQuantity(req, _res, next) {
    const rawMenuItemId = req.params?.menuItemId
    const rawQuantity = req.body?.quantity
    const issues = []

    validateRequiredNumber(issues, rawMenuItemId, 'menuItemId', 'Menu item id')
    validateRequiredNumber(issues, rawQuantity, 'quantity', 'Quantity')
    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA, issues))
    }
    req.params.menuItemId = Number(rawMenuItemId)
    req.body.quantity = Number(rawQuantity)
    next()
}

export function validateDeleteCartItem(req, _res, next) {
    const rawMenuItemId = req.params?.menuItemId
    const issues = []

    validateRequiredNumber(issues, rawMenuItemId, 'menuItemId', 'Menu item id')
    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA, issues))
    }
    req.params.menuItemId = Number(rawMenuItemId)
    next()
}
