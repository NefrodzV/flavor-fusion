import { type } from 'node:os'
import { DataIsInvalidError } from '../errors/data-is-invalid-error.js'
import { isString } from '../utils/string.js'
import { createIssue, ISSUE_CODES } from './index.js'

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
            createIssue('name', 'Name is required.', ISSUE_CODES.REQUIRED_FIELD)
        )
    } else if (typeof name !== 'string') {
        issues.push(
            createIssue(
                'name',
                'Name must be a string.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    }

    if (
        lastName == null ||
        (typeof lastName === 'string' && lastName.trim() === '')
    ) {
        issues.push(
            createIssue(
                'lastName',
                'Last name is required.',
                ISSUE_CODES.REQUIRED_FIELD
            )
        )
    } else if (typeof lastName !== 'string') {
        issues.push(
            createIssue(
                'lastName',
                'Last name must be a string.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    }

    if (email == null || (typeof email === 'string' && email.trim() === '')) {
        issues.push(
            createIssue(
                'email',
                'Email is required.',
                ISSUE_CODES.REQUIRED_FIELD
            )
        )
    } else if (!isString(email)) {
        issues.push(
            createIssue(
                'email',
                'Email must be a string.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    } else if (!EMAIL_REGEX.test(email)) {
        issues.push(
            createIssue(
                'email',
                'Invalid email address.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    }

    if (password == null || (isString(password) && password.trim() === '')) {
        issues.push(
            createIssue(
                'password',
                'Password is required.',
                ISSUE_CODES.REQUIRED_FIELD
            )
        )
    } else if (!isString(password)) {
        issues.push(
            createIssue(
                'password',
                'Password must be a string.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    } else if (password.length < 8) {
        issues.push(
            createIssue(
                'password',
                'Password must be at least 8 characters long.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    }

    if (
        confirmPassword == null ||
        (isString(password) && password.trim() === '')
    ) {
        issues.push(
            createIssue(
                'confirmPassword',
                'Confirm password is required.',
                ISSUE_CODES.REQUIRED_FIELD
            )
        )
    } else if (!isString(confirmPassword)) {
        issues.push(
            createIssue(
                'confirmPassword',
                'Confirm password must be a string.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    } else if (confirmPassword !== password) {
        issues.push(
            createIssue(
                'confirmPassword',
                'Password and confirm password not equal.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    }
    if (issues.length) {
        return next(new DataIsInvalidError(undefined, issues))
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
                'email',
                'Email is required.',
                ISSUE_CODES.REQUIRED_FIELD
            )
        )
    } else if (!isString(email)) {
        issues.push(
            createIssue(
                'email',
                'Email must be a string',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    } else if (!EMAIL_REGEX.test(email)) {
        issues.push(
            createIssue('email', 'Invalid email.', ISSUE_CODES.INVALID_FIELD)
        )
    }

    if (password == null || (isString(password) && password.trim() === '')) {
        issues.push(
            createIssue(
                'password',
                'Password is required.',
                ISSUE_CODES.REQUIRED_FIELD
            )
        )
    } else if (!isString(password)) {
        issues.push(
            createIssue(
                'password',
                'Password must be a string.',
                ISSUE_CODES.INVALID_FIELD
            )
        )
    }
    if (issues.length) {
        return next(new DataIsInvalidError(undefined, issues))
    }
    next()
}
