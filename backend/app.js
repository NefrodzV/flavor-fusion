import express from 'express'
import cors from 'cors'
import path from 'path'
import cookieParser from 'cookie-parser'
import { logError } from './utils/index.js'
import { fileURLToPath } from 'url'
import { AppError } from './errors/app-error.js'
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export function createApp({
    menuRouter = () => {},
    cartRouter = () => {},
    authRouter = () => {},
    orderRouter = () => {},
    stripeWebhookRouter = () => {},
}) {
    const app = express()

    app.use(
        cors({
            origin: 'http://localhost:5173',
            credentials: true,
        })
    )

    app.use('/api/stripe-hooks', stripeWebhookRouter)
    app.use(cookieParser())
    app.use(express.json())
    app.use(
        '/api/images/menu',
        express.static(path.join(__dirname, 'images', 'menu'))
    )

    app.use('/api/menu', menuRouter)
    app.use('/api/cart', cartRouter)
    app.use('/api/auth', authRouter)
    app.use('/api/orders', orderRouter)

    app.use((err, req, res, next) => {
        logError(err)
        if (err instanceof AppError) {
            return res.status(err.statusCode).json({
                message: err.message,
                issues: err.issues,
            })
        }
        console.error('Unknown error happened:', err)
        return res.sendStatus(500)
    })
    return app
}
