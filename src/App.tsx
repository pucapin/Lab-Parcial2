import { Routes, Route } from "react-router-dom";
import { Disponibles } from "./pages/Disponibles/Disponibles";
import { Resumen } from "./pages/Resumen/Resumen";
import AppProvider from "./context/AppContext"

function App() {
	return (
	<>
	<AppProvider>
	<Routes>
		<Route path="/" element={<Disponibles/>}></Route>
		<Route path="/resumen" element={<Resumen/>}></Route>
	</Routes>
	</AppProvider>
	</>
	
);
}

export default App;
