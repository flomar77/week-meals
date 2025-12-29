package org.test.meals.meal

//import jakarta.persistence.Entity
//import org.springframework.data.annotation.Id
//
//@Entity(name = "meal")
data class MealData(
    var id: Long?,
    var name: String,
    var type: String = "Unknown",
    var dishes: Set<String> = setOf()
)