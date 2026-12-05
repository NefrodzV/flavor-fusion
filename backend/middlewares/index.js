import { ISSUE_TYPES } from '../constants.js'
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
