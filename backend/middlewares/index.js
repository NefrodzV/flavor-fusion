export const ISSUE_CODES = {
    INVALID_FIELD: 'INVALID_FIELD', // For ui form input
    INVALID_VALUE: 'INVALID_VALUE',
    REQUIRED_FIELD: 'REQUIRED_FIELD', // For ui input
    REQUIRED_VALUE: 'REQUIRED_VALUE',
    REQUIRED_PARAM: 'REQUIRED_PARAM',
}
const ALLOWED_CODE_ISSUES = Object.values(ISSUE_CODES)
const UI_CODE_ISSUES = [ISSUE_CODES.INVALID_FIELD, ISSUE_CODES.REQUIRED_FIELD]
export function formatIssue(issueName, issueMessage, code) {
    if (!ALLOWED_CODE_ISSUES.includes(code)) {
        throw new Error(
            `Invalid code "${code}". Must be one of: ${ALLOWED_CODE_ISSUES.join(', ')}.`
        )
    }

    return {
        isInputField: UI_CODE_ISSUES.includes(code),
        code,
        field: issueName,
        message: issueMessage,
    }
}
