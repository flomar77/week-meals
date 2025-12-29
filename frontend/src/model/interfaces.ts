export interface Meal {
    id?: string,
    type: 'breakfast' | 'lunch' | 'dinner' | 'custom',
    dishes?: string[]
}

export interface Dish {
    id?: number,
    name: string,
    season?: string
}