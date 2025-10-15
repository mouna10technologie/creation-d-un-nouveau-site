import "./Cartes.css"
function Cartes({image,titre,description}){
return(
<>
<div className="div_cartes">

<img src={image} alt="des images" height="140px" width="140px"/>

<h1>{titre}</h1>

<p>{description}</p>

</div>
</>
)}
export default Cartes