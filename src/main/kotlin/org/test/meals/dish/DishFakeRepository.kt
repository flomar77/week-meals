package org.test.meals.dish

import org.springframework.stereotype.Repository

interface DishRepository {
    fun index(): List<DishData>
    fun get(id: Long): DishData?
    fun save(data: DishData): DishData?
}

@Repository
class DishFakeRepository : DishRepository {
    private var id: Long = 0
    val dishes = mutableListOf<DishData>()
    override fun index(): List<DishData> = dishes
    override fun get(id: Long): DishData? {
        val dish = dishes.find { it.id == id }
        return dish
    }

    override fun save(data: DishData): DishData? {
        return if (!nameExists(data.name)) {
            id++
            dishes.add(data.copy(id = id))
            get(id)
        } else null

    }

    fun delete(id: Long): Boolean {
        dishes.removeIf { it.id == id }
        // TODO
        return true
    }

    private fun nameExists(name: String): Boolean = dishes.any { it.name == name }
}