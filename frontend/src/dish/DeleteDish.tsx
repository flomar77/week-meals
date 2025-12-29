interface DeleteDishButtonProps {
    dishId: number
}

const DeleteDishButton = ({dishId}: DeleteDishButtonProps) => {
    const deleteDishRequest = async () => {
        try {
            const delRequest = await fetch("http://localhost:8080/api/dishes/delete", {
                headers: {
                    "Content-Type": "application/json"
                },
                method: 'POST',
                body: JSON.stringify(dishId)
            });
            const data = await delRequest.json();
            console.log('deleteDishRequest : ' + data);
        } catch (e) {
            if (e instanceof TypeError) {
                console.error('There was a network issue:', e.message);
            } else {
                console.error('Application error:', e);
            }
        }
    }
    const onClickEvent = (e: React.MouseEvent<HTMLButtonElement>) => {
        //     e.preventDefault();
        console.log('click');
        deleteDishRequest();
    }
    return <button type="button" onClick={(e) => onClickEvent(e)}>Delete</button>
}

export default DeleteDishButton;