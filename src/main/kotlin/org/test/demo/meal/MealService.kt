package org.test.demo.meal

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.stereotype.Service

@Service
class MealService {
    @Autowired
    val mealRepository: MealRepository = MealFakeRepository()
    fun addMeal(data: MealData) {
        mealRepository.saveMeal(data);
    }
}