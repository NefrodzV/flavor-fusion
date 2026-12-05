import { type } from 'node:os'
import { DataIsInvalidError } from '../errors/data-is-invalid-error.js'
import { isString } from '../utils/string.js'
import { createIssue } from './index.js'
import { AppError } from '../errors/app-error.js'
import { ERROR_TYPES, ISSUE_TYPES } from '../constants.js'

const EMAIL_REGEX =
    /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*$/i

export function validateRegisterUser(req, _res, next) {
    const issues = []
    const name = req.body?.name
    const lastName = req.body?.lastName
    const email = req.body?.email
    const password = req.body?.password
    const confirmPassword = req.body?.confirmPassword

    if (name == null || (typeof name === 'string' && name.trim() === '')) {
        issues.push(
            createIssue(ISSUE_TYPES.REQUIRED_FIELD, 'name', 'Name is required.')
        )
    } else if (typeof name !== 'string') {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'name',
                'Name must be a string.'
            )
        )
    }

    if (
        lastName == null ||
        (typeof lastName === 'string' && lastName.trim() === '')
    ) {
        issues.push(
            createIssue(
                ISSUE_TYPES.REQUIRED_FIELD,
                'lastName',
                'Last name is required.'
            )
        )
    } else if (typeof lastName !== 'string') {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'lastName',
                'Last name must be a string.'
            )
        )
    }

    if (email == null || (typeof email === 'string' && email.trim() === '')) {
        issues.push(
            createIssue(
                ISSUE_TYPES.REQUIRED_FIELD,
                'email',
                'Email is required.'
            )
        )
    } else if (!isString(email)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'email',
                'Email must be a string.'
            )
        )
    } else if (!EMAIL_REGEX.test(email)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'email',
                'Invalid email address.'
            )
        )
    }

    if (password == null || (isString(password) && password.trim() === '')) {
        issues.push(
            createIssue(
                ISSUE_TYPES.REQUIRED_FIELD,
                'password',
                'Password is required.'
            )
        )
    } else if (!isString(password)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'password',
                'Password must be a string.'
            )
        )
    } else if (password.length < 8) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'password',
                'Password must be at least 8 characters long.'
            )
        )
    }

    if (
        confirmPassword == null ||
        (isString(password) && password.trim() === '')
    ) {
        issues.push(
            createIssue(
                ISSUE_TYPES.REQUIRED_FIELD,
                'confirmPassword',
                'Confirm password is required.'
            )
        )
    } else if (!isString(confirmPassword)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'confirmPassword',
                'Confirm password must be a string.'
            )
        )
    } else if (confirmPassword !== password) {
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
    if (email == null || (isString(email) && email.trim() === '')) {
        issues.push(
            createIssue(
                ISSUE_TYPES.REQUIRED_FIELD,
                'email',
                'Email is required.'
            )
        )
    } else if (!isString(email)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'email',
                'Email must be a string'
            )
        )
        createIssue('email', 'Invalid email.', ISSUE_TYPES.INVALID_FIELD)
    } else if (!EMAIL_REGEX.test(email)) {
        issues.push()
    }

    if (password == null || (isString(password) && password.trim() === '')) {
        issues.push(
            createIssue(
                ISSUE_TYPES.REQUIRED_FIELD,
                'password',
                'Password is required.'
            )
        )
    } else if (!isString(password)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                'password',
                'Password must be a string.'
            )
        )
    }
    if (issues.length) {
        return next(new AppError(ERROR_TYPES.INVALID_DATA, issues))
    }
    next()
}
