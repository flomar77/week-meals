interface AddDishFormProps {
    onDishAdded: ()=>void
}

import {type ChangeEvent, useState} from "react";

// @ts-ignore
enum DishSeason {
    NONE = "None",
    SPRING = "Spring",
    SUMMER = "Summer",
    AUTUMN = "Autumn",
    WINTER = "Winter",
}

const AddDishForm = ({onDishAdded}: AddDishFormProps) => {
    const [dish, setDish] = useState<string | null>(null);
    const [dishSeason, setDishSeason] =  useState<DishSeason>(DishSeason.NONE);
    const [isSaving, setIsSaving] = useState(false);
    const onChangeDishName = (e: ChangeEvent<HTMLInputElement>) => {
        setDish(e.target.value);
    }
    const handleSelectSeasonChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setDishSeason(e.target.value as DishSeason);
    };
    const saveDish = async () => {
        setIsSaving(true);
        try {
            const dishData = {id: undefined, name: dish, season: (dishSeason !== DishSeason.NONE) ? dishSeason : null}
            const request = await fetch('http://localhost:8080/api/dishes/add', {
                headers: {"Content-Type": "application/json"},
                method: 'POST',
                body: JSON.stringify(dishData),
            });
            const data = await request.json();
            setDish(data);
            onDishAdded();
            console.log(data?.id);
        } catch (error) {
            console.log(error);
        }
        setIsSaving(false);
    };
    const clickEvent = () => {
        saveDish();
    }
    return(
        <><h3>Add dish</h3>
        <form id={'AddDishForm'}>
            {
                isSaving
                ?
                <p>Saving...</p>
                :
                <>
                    <label htmlFor="name">Give your dish a name:</label>
                    <input type="text" id="name" onChange={(e)=>onChangeDishName(e)}/>
                    <label htmlFor="type">Select a type:</label>
                    <select name="type" id="type" onChange={e=> {
                        e.preventDefault()
                        handleSelectSeasonChange(e)
                    }}>
                        {
                            Object.entries(DishSeason).map((type)=>(
                                <option value={type[0]}>{type[1]}</option>
                            ))
                        }
                    </select>
                </>
            }
            <button onClick={e => {
                e.preventDefault();
                clickEvent();
            }} type="submit">Add dish</button>
        </form>
        </>
    )
}

export default AddDishForm;