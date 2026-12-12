export class AppError extends Error {
    constructor(
        type,
        issues = [],
        message = ERROR_DETAILS[type]?.message ?? 'An error has occured'
    ) {
        super(message)
        this.name = 'AppError'
        this.type = type
        this.issues = Array.isArray(issues) ? issues : [issues]
        this.statusCode = ERROR_DETAILS[type]?.statusCode ?? 500
    }
}

export const ERROR_TYPES = {
    INVALID_DATA: 'INVALID_DATA',
    DUPLICATE_EMAIL: 'DUPLICATE_EMAIL',
    INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
    NOT_FOUND: 'NOT_FOUND',
    EMPTY_CART: 'EMPTY_CART',
    ORDER_NOT_CANCELABLE: 'ORDER_NOT_CANCELABLE',
    NOT_AUTHENTICATED: 'NOT_AUTHENTICATED',
}

export const ERROR_DETAILS = {
    [ERROR_TYPES.INVALID_DATA]: {
        statusCode: 400,
        message: 'There is invalid data.',
    },
    [ERROR_TYPES.DUPLICATE_EMAIL]: {
        statusCode: 409,
        message: 'There is an issue with the email to be registered.',
    },
    [ERROR_TYPES.INVALID_CREDENTIALS]: {
        statusCode: 401,
        message: 'Incorrect email or password.',
    },
    [ERROR_TYPES.NOT_FOUND]: {
        statusCode: 404,
        message: 'Resource not found',
    },
    [ERROR_TYPES.EMPTY_CART]: {
        statusCode: 400,
        message: 'Cart is empty.',
    },
    [ERROR_TYPES.ORDER_NOT_CANCELABLE]: {
        statusCode: 400,
        message: 'Order cannot be canceled.',
    },
    [ERROR_TYPES.NOT_AUTHENTICATED]: {
        statusCode: 401,
        message: 'Not authenticated.',
    },
}

export const ISSUE_TYPES = {
    INVALID_FIELD: 'INVALID_FIELD', // For ui form input
    INVALID_VALUE: 'INVALID_VALUE',
    REQUIRED_FIELD: 'REQUIRED_FIELD', // For ui input
    REQUIRED_VALUE: 'REQUIRED_VALUE',
    REQUIRED_PARAM: 'REQUIRED_PARAM',
    DUPLICATE_EMAIL: 'DUPLICATE_EMAIL',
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
