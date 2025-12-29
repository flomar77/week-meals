package org.test.meals.dish

import org.junit.jupiter.api.Assertions
import org.junit.jupiter.api.Test

class DishServiceTest {
    private val dishService = DishService()

    @Test
    fun `Test index dishes is empty`() {
        val dishes = dishService.get()
        Assertions.assertEquals(0, dishes.size)
    }

    @Test
    fun `Test index dishes`() {
        dishService.add(DishData(1, "A"))
        dishService.add(DishData(2, "B"))
        val dishes = dishService.get()
        Assertions.assertEquals(2, dishes.size)
    }

    @Test
    fun `Test index dishes 1`() {
        val data = DishData(1, "A")
        dishService.add(data)
        val dishes = dishService.get()
        Assertions.assertEquals(1, dishes.size)
        val actual = dishService.get(1)
        Assertions.assertEquals(data, actual)
    }
}