import{Link}from "react-router-dom"
import "./NavBar.css"
function NavBar(){
return(

<>
<nav>
<div className="div_NavBar">
<img alt="logo fleur" src="./fleur.png"  width="70px" height="70px"/>
<ul className="ul_nav">

<Link to ="/">Acceuil</Link>
<Link to="/Fleurs">Fleurs</Link>
<Link to="/Bouquet">Bouquet</Link>
<Link to="/Contact">Contact</Link>
</ul>


</div>
</nav>
</>

)


}
export default NavBar