import { AppContext, type SpaceType } from "../../context/AppContext";
import { useContext } from "react";

export const Space = ({id, name, type, capacity, location, pricePerHour, available}: SpaceType) => {


        const context = useContext(AppContext);
    
        if(!context){
            throw new Error('context not exist')
        }
        const { addReservation } = context;

    return(
        <>
        <p>{id}</p>
        <h1>{name}</h1>
        <h2>{type}</h2>
        <p>{capacity}</p>
        <p>{location}</p>
        <p>{pricePerHour}</p>
        <p>Available: {available ? "yes" : "no"}</p>
        <button onClick={() => addReservation({id, name, type, capacity, location, pricePerHour, available})}>Reservar</button>

        </>
    )
}