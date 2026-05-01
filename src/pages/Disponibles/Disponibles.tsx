import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom"
import { AppContext, type SpaceType } from "../../context/AppContext";
import { Space } from "../../components/Space/Space";

export const Disponibles = () => {
    const navigate = useNavigate();
    const [filterT, setFilterT] = useState("all");
    const context = useContext(AppContext);

    if(!context){
        throw new Error('context not exist')
    }
    const { setFilter, filtered, filter } = context;

    const manageType = (type: string) => {
        setFilterT(type);
        setFilter((prev) => ({
            ...prev,
            type: type
        }))
    }
    


    return(
        <>
        <button onClick={() => navigate("resumen")}>Ir a resumen y reservas</button>
        <h1>Disponibles</h1>

        <h2>Filters</h2>
        <button onClick={() => setFilter((prev) => ({
            ...prev,
            available: !prev.available
        }))}>Show only {filter.available ? "non available" : "available"}</button>
        <select value={filterT} onChange={(e) => manageType(e.target.value)}>
            <option value="all">All</option>
            <option value="meeting room">Meeting room</option>
            <option value="private office">Private office</option>
            <option value="shared desk">Shared Desk</option>
        </select>

        {filtered.map((space: SpaceType) => 
            <Space id={space.id} name={space.name} type={space.type} capacity={space.capacity} location={space.location} pricePerHour={space.pricePerHour} available={space.available}/>
        )}


        </>
    )
}