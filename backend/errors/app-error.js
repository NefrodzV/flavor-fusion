export class AppError extends Error {
    constructor(
        type,
        issues = [],
        message = ERROR_DETAILS[type]?.message ?? 'An error has occured'
    ) {
        super(message)
        this.name = 'AppError'
        this.type = type
        this.issues = issues
        this.statusCode = ERROR_DETAILS[type]?.statusCode ?? 500
    }
}

export const ERROR_TYPES = {
    INVALID_DATA: 'INVALID_DATA',
}
export const ERROR_DETAILS = {
    [ERROR_TYPES.INVALID_DATA]: {
        statusCode: 400,
        message: 'There is invalid data in fields.',
    },
}

export const ISSUE_TYPES = {
    INVALID_FIELD: 'INVALID_FIELD', // For ui form input
    INVALID_VALUE: 'INVALID_VALUE',
    REQUIRED_FIELD: 'REQUIRED_FIELD', // For ui input
    REQUIRED_VALUE: 'REQUIRED_VALUE',
    REQUIRED_PARAM: 'REQUIRED_PARAM',
}

const ALLOWED_ISSUE_TYPES = Object.values(ISSUE_TYPES)
export function createIssue(type, issueName, issueMessage) {
    if (!ALLOWED_ISSUE_TYPES.includes(type)) {
        throw new Error(
            `Invalid type "${type}". Must be one of: ${ALLOWED_ISSUE_TYPES.join(', ')}.`
        )
    }

    return {
        type,
        field: issueName,
        message: issueMessage,
    }
}
