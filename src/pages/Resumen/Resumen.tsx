import { useNavigate } from "react-router-dom"
import { AppContext, type SpaceType } from "../../context/AppContext";
import { useContext, useEffect, useState } from "react";
import { Space } from "../../components/Space/Space";

export const Resumen = () => {
    const navigate = useNavigate()
    const [total, setTotal] = useState<number>(0); 
    
        const context = useContext(AppContext);
    
        if(!context){
            throw new Error('context not exist')
        }
        const { reserved, spaces, available } = context;



        useEffect(() => {

        // for each no devuelve nada.. no puedo modificar total directamente. 
        // no conocia reduce pero al usarlo se soluciona :(

        const sum = reserved.reduce((acc, space) => acc + space.pricePerHour, 0);
        setTotal(sum);

        //setTotal((prev) => reserved.forEach((space) => {prev += space.pricePerHour}))

        //setTotal(reserved.forEach((space) => {total += space.pricePerHour}))
        }, [reserved])

    return(
        <>
        <button onClick={() => navigate("/")}>Ir a disponibles</button>
        <h1>Resumen</h1>
        <p>total espacios: {spaces.length}</p>
        <p>total disponible: {available.length}</p>
        <p>reservas activas: {reserved.length}</p>
        <p>ingresos: {total}</p>

        <h1>Reservas</h1>
        <p>total: </p>
                {reserved.map((space: SpaceType) => 
                    <Space id={space.id} name={space.name} type={space.type} capacity={space.capacity} location={space.location} pricePerHour={space.pricePerHour} available={space.available}/>
                )}
        </>
    )
}