import {useEffect, useState} from 'react'
import DishItem from "./DishItem.tsx";
import DeleteDishButton from "./DeleteDish.tsx";

export interface DishItemInterface {
    id: number,
    name: string,
    season?: string
}

const Dishes = () => {
    const [dishes, setDishes] = useState<DishItemInterface[]>([]);
    useEffect(() => {
        const fetchDishes = async () => {
            try {
                const request = await fetch('http://localhost:8080/api/dishes');
                const data = await request.json();
                setDishes(data);
            } catch (error) {
                console.log(error);
            }
        };
        fetchDishes();
    }, []);
    return (
        <div className={"dishes-list flex"}>
            <h2>Available dishes:</h2>
            {(dishes?.length > 0) ?
                <ul className="">
                    {dishes.map(dish =>
                        <li className={"flex flex-row"}>
                            <DishItem key={dish.id} id={dish.id} name={dish.name}/>
                            <DeleteDishButton dishId={dish.id}/>
                        </li>)}
                </ul> : <p>No items found.</p>
            }
        </div>
    )
}

export default Dishes;
