package org.test.demo.meal

import org.springframework.stereotype.Repository
import org.test.demo.meal.MealData

interface MealRepository {
    fun getMeal(id: Long): MealData
    fun saveMeal(mealData: MealData)
}
@Repository
class MealFakeRepository: MealRepository {
    private var id: Long = 0;
    val meals = mutableListOf<MealData>()
    override fun getMeal(id: Long): MealData {
        val meal = meals.find { it.id == id }
        if (meal == null) {
            throw Exception("Could not find meal with id $id")
        }
        return meal
    }
    override fun saveMeal(mealData: MealData) {
        var id = id + 1;
        meals.add(mealData.copy(id = id))
    }
}