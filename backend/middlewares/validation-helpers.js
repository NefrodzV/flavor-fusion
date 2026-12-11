import { ISSUE_TYPES, createIssue } from '../errors/app-error.js'

export function isDefined(val) {
    return val !== undefined && val !== null && val !== ''
}
export function isString(string) {
    return typeof string === 'string'
}

export function validateRequiredString(issues, value, fieldName, label) {
    if (value == null || (isString(value) && value.trim() === '')) {
        issues.push(
            createIssue(
                ISSUE_TYPES.REQUIRED_FIELD,
                fieldName,
                `${label} is required.`
            )
        )
        return false
    }

    if (!isString(value)) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_FIELD,
                fieldName,
                `${label} must be a string.`
            )
        )
        return false
    }

    return true
}

export function validateRequiredNumber(issues, value, fieldName, label) {
    if (value == null) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_VALUE,
                fieldName,
                `${label} is not defined.`
            )
        )
        return false
    } else if (Number.isNaN(new Number(value))) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_VALUE,
                fieldName,
                `${label} must be a number type.`
            )
        )
        return false
    } else if (value <= 0) {
        issues.push(
            createIssue(
                ISSUE_TYPES.INVALID_VALUE,
                fieldName,
                `${label} must be greater than 0.`
            )
        )
        return false
    }
    return true
}
