import AddDishForm from "./dish/AddDishForm.tsx";
import Dishes from "./dish/Dishes.tsx";


const App = () => {
    return (
        <div className="flex flex-wrap flex-col gap-3 bg-blue-50">
            <h2>Available dishes:</h2>
            <div className="flex flex-wrap flex-row gap-3">
                <div className="w-lg flex-2/3 rounded bg-white">
                    <Dishes/>
                </div>
                <div className="w-sm flex-1/3">
                    <AddDishForm onDishAdded={() => {
                    }}/>
                </div>
            </div>
        </div>
    )
}

export default App;
