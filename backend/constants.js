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
