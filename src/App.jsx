import{BrowserRouter} from "react-router-dom"
import AppRoutes from "./AppRoutes"
import Footer from "./Footer"
import NavBar from "./NavBar"

import "./App.css"
function App(){


return (

 <>
 <BrowserRouter>
 <NavBar/>
<AppRoutes/>

 <Footer/>
 </BrowserRouter>
</>
)


}
export default App