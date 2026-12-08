import { InvalidCredentialsError } from '../errors/incorrect-email-or-password-error.js'
import { ERROR_TYPES, ISSUE_TYPES, createIssue } from '../errors/app-error.js'
import { env } from '../config/env.js'
export function createAuthService({
    userRepository,
    tokenService,
    hashService,
    cartService,
}) {
    return {
        register: async ({ name, lastName, email, password }) => {
            const existing = await userRepository.findByEmail(email)
            if (existing)
                throw new AppError(
                    ERROR_TYPES.DUPLICATE_EMAIL,
                    createIssue(
                        ISSUE_TYPES.DUPLICATE_EMAIL,
                        'email',
                        'An account is already linked to this email'
                    )
                )
            const hashed = await hashService.hash(password)
            const user = await userRepository.createUser(
                name,
                lastName,
                email,
                hashed
            )

            await cartService.createCart(user.id)

            const token = await tokenService.sign(
                { userId: user.id },
                env.jwtSecret
            )
            return { user, token }
        },

        login: async (email, password) => {
            const existing = await userRepository.findByEmail(email)
            if (!existing) throw new InvalidCredentialsError()
            if (!(await hashService.compare(password, existing.password)))
                throw new InvalidCredentialsError()
            const token = await tokenService.sign(
                { userId: existing.id },
                env.jwtSecret
            )
            return { user: existing, token }
        },

        getCurrentUser: async (userId) => {
            const user = await userRepository.findById(userId)
            return user
        },
    }
}
