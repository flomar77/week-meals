interface DishItemProps {
    id: number;
    name: string;
}

const DishItem = ({id, name}: DishItemProps) => {
    return(
        <div>
            <p>{name} <i>({id})</i></p>
        </div>
    )
}

export default DishItem;