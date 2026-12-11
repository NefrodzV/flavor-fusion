import {
    AppError,
    createIssue,
    ERROR_TYPES,
    ISSUE_TYPES,
} from '../errors/app-error.js'
import { DataIsInvalidError } from '../errors/data-is-invalid-error.js'
import { isPositiveInt } from '../utils/number.js'
import { validateRequiredNumber } from './validation-helpers.js'

export function validateAddCartItem(req, res, next) {
    const rawMenuItemId = req.body?.menuItemId
    const rawQuantity = req.body?.quantity
    const issues = []

    validateRequiredNumber(issues, rawMenuItemId, 'menuItemId', 'Menu item id')
    validateRequiredNumber(issues, rawQuantity, 'quantity', 'Quantity')

    if (issues.length) {
        next(new AppError(ERROR_TYPES.INVALID_DATA, issues))
    }

    req.body.menuItemId = rawMenuItemId
    req.body.quantity = rawQuantity
    next()
}

export function validateUpdateItemQuantity(req, _res, next) {
    const rawMenuItemId = req.params.menuItemId
    const rawQuantity = req.body?.quantity
    const errors = {}

    if (rawMenuItemId == null) {
        errors.menuItemId = 'Menu item id is required.'
    }

    if (!rawQuantity == null) {
        errors.quantity = 'Quantity is required.'
    }
    if (Object.keys(errors).length) {
        next(new DataIsInvalidError(undefined, errors))
    }
    const menuItemId = Number(req.params.menuItemId)
    const quantity = Number(req.body?.quantity)

    if (Number.isNaN(menuItemId)) {
        errors.menuItemId = 'Menu item id must be a number.'
    }

    if (Number.isNaN(quantity)) {
        errors.quantity = 'Quantity must be a number'
    }

    if (Object.keys(errors).length) {
        next(new DataIsInvalidError(undefined, errors))
    }

    if (!isPositiveInt(menuItemId)) {
        errors.menuItemId = 'Menu item id must be a positive integer.'
    }

    if (!isPositiveInt(quantity)) {
        errors.quantity = 'Quantity must be a positive integer.'
    }

    if (Object.keys(errors).length) {
        next(new DataIsInvalidError(undefined, errors))
    }

    req.params.menuItemId = menuItemId
    req.body.quantity = quantity
    next()
}

export function validateDeleteCartItem(req, _res, next) {
    const rawMenuItemId = req.params.menuItemId

    const issues = []

    if (rawMenuItemId == null) {
        issues.push(
            createIssue(
                ERROR_TYPES.INVALID_DATA,
                'menuItemId',
                'Menu item id is required.'
            )
        )
    }

    if (Object.keys(errors).length) {
        next(new DataIsInvalidError(undefined, errors))
    }

    const menuItemId = Number(rawMenuItemId)

    if (Number.isNaN(menuItemId)) {
        errors.menuItemId = 'Menu item id must be a number.'
    }

    if (Object.keys(errors).length) {
        next(new DataIsInvalidError(undefined, errors))
    }

    if (!isPositiveInt(menuItemId)) {
        errors.menuItemId = 'Menu item id must be a positive integer.'
    }

    if (Object.keys(errors).length) {
        next(new DataIsInvalidError(undefined, errors))
    }

    req.params.menuItemId = menuItemId
    next()
}
