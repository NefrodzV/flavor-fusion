import { AppError, ERROR_TYPES } from '../errors/app-error.js'

export function createMenuService(menuRepository) {
    return {
        getAll: async () => {
            const menu = await menuRepository.getAll()
            if (!menu) throw new AppError(ERROR_TYPES.NOT_FOUND)
            return menu
        },

        getMenuItemWithSlug: async (slug) => {
            const menuItem = await menuRepository.getMenuItemWithSlug(slug)
            if (!menuItem) throw new AppError(ERROR_TYPES.NOT_FOUND)
            return menuItem
        },
    }
}
