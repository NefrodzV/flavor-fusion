import {
    AppError,
    ERROR_TYPES,
    ISSUE_TYPES,
    createIssue,
} from '../errors/app-error.js'
import { validateRequiredString } from './validation-helpers.js'

const EMAIL_REGEX =
    /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*$/i

export function validateRegisterUser(req, _res, next) {
    const issues = []
    const name = req.body?.name
    const lastName = req.body?.lastName
    const email = req.body?.email
    const password = req.body?.password
    const confirmPassword = req.body?.confirmPassword

    validateRequiredString(issues, name, 'name', 'Name')
    validateRequiredString(issues, lastName, 'lastName', 'Last name')
    const hasValidEmailString = validateRequiredString(
        issues,
        email,
        'email',
        'Email'
    )
    if (hasValidEmailString && !EMAIL_REGEX.test(email)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'email',
                'Invalid email address.'
            )
        )
    }
    const hasValidPasswordString = validateRequiredString(
        issues,
        password,
        'password',
        'Password'
    )
    if (hasValidPasswordString && password.length < 8) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'password',
                'Password must be at least 8 characters long.'
            )
        )
    }
    const hasValidConfirmPasswordString = validateRequiredString(
        issues,
        confirmPassword,
        'confirmPassword',
        'Confirm password'
    )
    if (hasValidConfirmPasswordString && confirmPassword !== password) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'confirmPassword',
                'Password and confirm password not equal.'
            )
        )
    }
    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA, issues))
    }

    next()
}

export function validateLoginUser(req, _res, next) {
    const email = req.body?.email
    const password = req.body?.password
    const issues = []
    validateRequiredString(issues, email, 'email', 'Email')
    validateRequiredString(issues, password, 'password', 'Password')

    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA, issues))
    }
    next()
}
