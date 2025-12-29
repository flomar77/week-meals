package org.test.meals.dish

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.stereotype.Service

@Service
class DishService {
    @Autowired
    val dishRepository: DishRepository = DishFakeRepository()
    fun add(data: DishData): DishData? = dishRepository.save(data)
    fun get(id: Long): DishData? = dishRepository.get(id)
    fun get(): List<DishData> = dishRepository.index()
    fun delete(id: Long): Boolean = dishRepository.delete(id)
}