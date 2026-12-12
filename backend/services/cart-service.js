import { AppError, ERROR_TYPES } from '../errors/app-error.js'

export function createCartService(cartRepository) {
    return {
        getCart: async (userId) => {
            const cart = await cartRepository.getCartByUserId(userId)
            if (!cart) throw new AppError(ERROR_TYPES.NOT_FOUND)
            return cart
        },

        addItem: async (userId, menuItemId, quantity) => {
            await cartRepository.upsertCartItem(userId, menuItemId, quantity)
            return await cartRepository.getCartByUserId(userId)
        },

        updateItemQuantity: async (userId, menuItemId, quantity) => {
            const updated = await cartRepository.setCartItemQuantity(
                userId,
                menuItemId,
                quantity
            )
            if (!updated) {
                throw new AppError(ERROR_TYPES.NOT_FOUND)
            }
            return await cartRepository.getCartByUserId(userId)
        },

        removeItem: async (userId, menuItemId) => {
            const removed = await cartRepository.deleteCartItem(
                userId,
                menuItemId
            )
            if (!removed) {
                throw new AppError(ERROR_TYPES.NOT_FOUND)
            }
            return await cartRepository.getCartByUserId(userId)
        },

        createCart: async (userId) => {
            return await cartRepository.createCart(userId)
        },
    }
}
