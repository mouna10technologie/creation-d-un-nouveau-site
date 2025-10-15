import {Routes, Route ,Link } from "react-router-dom"
import Contact from "./Contact"
import Fleurs from "./Fleurs"
import Bouquet from "./Bouquet"
import Acceuil from "./Acceuil"
function AppRoutes(){

return(

<>
<Routes>
<Route path="/" element={<Acceuil/>}></Route>
<Route path="/Fleurs" element={<Fleurs/>}></Route>
<Route path="/Bouquet" element={<Bouquet/>}></Route>
<Route path="/Contact" element={<Contact/>}></Route>




</Routes>

</>





)





}
export default AppRoutes