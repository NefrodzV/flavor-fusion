import { AppError, ERROR_DETAILS, ERROR_TYPES } from '../errors/app-error.js'
import { DataIsInvalidError } from '../errors/data-is-invalid-error.js'
import { isPositiveInt } from '../utils/number.js'
import { validateRequiredNumber } from './validation-helpers.js'

export function validateCancelOrder(req, _res, next) {
    const rawOrderId = req.params?.orderId
    const issues = []
    validateRequiredNumber(issues, rawOrderId, 'orderId', 'Order id')
    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA))
    }
    req.params.orderId = Number(rawOrderId)
    next()
}
