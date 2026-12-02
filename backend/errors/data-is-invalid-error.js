export class DataIsInvalidError extends Error {
    constructor(message = 'Invalid data', issues = []) {
        super(message)
        this.name = 'DataIsInvalidError'
        this.statusCode = 400
        this.issues = issues
    }
}
