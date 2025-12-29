package org.test.demo.meal

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@CrossOrigin(origins = ["http://localhost:5173"], allowCredentials = "true")
@RequestMapping("/api")
class MealController {
    @Autowired
    val mealService: MealService = MealService()
    @GetMapping("/meals")
    fun getMeals(): List<MealData> {
        return listOf(MealData(1, "First meal unknown"))
    }
    @PostMapping("/meal")
    fun addMeal(@RequestBody mealData: MealData) {
        mealService.addMeal(mealData);
    }
    // Add Meal
    // Add Dish
}