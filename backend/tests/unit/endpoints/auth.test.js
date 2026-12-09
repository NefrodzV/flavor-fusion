import request from 'supertest'
import test from 'node:test'
import assert from 'node:assert'
import { createApp } from '../../../app.js'
import { createAuthController } from '../../../controllers/auth-controller.js'
import { createAuthRouter } from '../../../routers/auth-router.js'

new AppError(
    ERROR_TYPES.DUPLICATE_EMAIL,
    createIssue(
        ISSUE_TYPES.DUPLICATE_EMAIL,
        'email',
        'An account is already linked to this email'
    )
)
import {
    AppError,
    createIssue,
    ERROR_DETAILS,
    ERROR_TYPES,
    ISSUE_TYPES,
} from '../../../errors/app-error.js'

const createFakeApp = (authService) => {
    const calls = { register: null, login: null, me: null }

    if (!authService) {
        authService = {
            register: ({ name, lastName, email, password }) => {
                calls.register = { name, lastName, email, password }
                return { user: {} }
            },
            login: (email, password) => {
                calls.login = { email, password }
                return { user: {} }
            },
            getCurrentUser: (userId) => {
                calls.me = { userId }
                return { userId }
            },
        }
    }

    const authController = createAuthController(authService)
    const authRouter = createAuthRouter(authController, (req, res, next) => {
        req.user = { id: 5 }
        next()
    })
    const app = createApp({ authRouter })

    return { app, calls }
}

test('/api/auth/register return user and 200', async () => {
    const { app, calls } = createFakeApp()
    const res = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'neftaly',
            lastName: 'Rodriguez',
            email: 'neftaly@gmail.com',
            password: '12345678',
            confirmPassword: '12345678',
        })
        .expect('Content-Type', /json/)
        .expect(201)

    assert.ok(res.body.user)
    assert.deepStrictEqual(calls.register, {
        name: 'neftaly',
        lastName: 'Rodriguez',
        email: 'neftaly@gmail.com',
        password: '12345678',
    })
})

test('/api/auth/register throws error and 400', async () => {
    const { app, calls } = createFakeApp()
    const issuesExists = {
        name: false,
        lastName: false,
        email: false,
        password: false,
        confirmPassword: false,
    }
    const res = await request(app)
        .post('/api/auth/register')
        .send()
        .expect('Content-Type', /json/)
        .expect(400)

    assert.equal(calls.register, null)

    for (const issue in res.body.issues) {
        if (Object.hasOwn(issuesExists, issue.fieldName)) {
            issuesExists[issue.fieldName] = true
        }
    }
    assert.notDeepStrictEqual(issuesExists, {
        name: true,
        lastName: true,
        email: true,
        password: true,
        confirmPassword: true,
    })
})

test('/api/auth/register throws EmailAlreadyExistsError', async () => {
    const { app } = createFakeApp({
        register: async () => {
            throw new AppError(
                ERROR_TYPES.DUPLICATE_EMAIL,
                createIssue(
                    ISSUE_TYPES.DUPLICATE_EMAIL,
                    'email',
                    'An account is already linked to this email'
                )
            )
        },
    })

    const res = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'aism',
            lastName: 'asihd',
            email: 'asdjsd@gmail.com',
            password: '12345678',
            confirmPassword: '12345678',
        })
        .expect('Content-Type', /json/)
        .expect(409)
    assert.ok(
        res.body.issues.find(
            (issue) =>
                issue.field === 'email' &&
                issue.type === ISSUE_TYPES.DUPLICATE_EMAIL
        )
    )
})

test('/api/auth/me return user and 200', async () => {
    const { app, calls } = createFakeApp()
    const res = await request(app)
        .get('/api/auth/me')
        .expect('Content-Type', /json/)
        .expect(200)

    assert.deepStrictEqual(calls.me, { userId: 5 })
    assert.ok(res.body.user)
})

test('/api/auth/login throws errors and 400', async () => {
    const { app, calls } = createFakeApp({
        login: async () => {},
    })
    const res = await request(app)
        .post('/api/auth/login')
        .expect('Content-Type', /json/)
        .expect(400)

    const issuesExist = {
        email: false,
        password: false,
    }
    assert.equal(calls.login, null)
    for (const issue in res.body.issues) {
        if (Object.hasOwn(issue)) {
            issuesExist[issue] = true
        }
    }

    assert.notDeepStrictEqual(issuesExist, {
        email: true,
        password: true,
    })
})

test.only('/api/auth/login throws InvalidCredentials error', async () => {
    const { app, calls } = createFakeApp({
        login: async () => {
            throw new AppError(ERROR_TYPES.INVALID_CREDENTIALS)
        },
    })
    const res = await request(app)
        .post('/api/auth/login')
        .send({ password: 'Neftaly', email: 'neftaly@gmail.com' })
        .expect('Content-Type', /json/)
        .expect(401)
    assert.equal(calls.login, null)
    assert.ok(res.body.message)
    assert.equal(
        res.body.message,
        ERROR_DETAILS[ERROR_TYPES.INVALID_CREDENTIALS].message
    )
})
