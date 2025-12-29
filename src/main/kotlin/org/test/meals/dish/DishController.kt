package org.test.meals.dish

import org.springframework.web.bind.annotation.*

@RestController
@CrossOrigin(origins = ["http://localhost:5173"], allowCredentials = "true")
@RequestMapping("/api")
class DishController(val dishService: DishService) {
    @GetMapping("/dishes")
    fun getDish(): List<DishData> {
        return dishService.get()
    }

    @PostMapping("/dishes/add")
    fun addDish(@RequestBody dishData: DishData): DishData? {
        println("Result: $dishData")
        return dishService.add(dishData)
    }

    @PostMapping("/dishes/delete")
    fun addDish(@RequestBody id: Long): Boolean {
        println("Result: $id")
        return dishService.delete(id)
    }

    @GetMapping("/dish")
    fun getDish(@RequestParam("id") id: Long): DishData? {
        return dishService.get(id)
    }
}