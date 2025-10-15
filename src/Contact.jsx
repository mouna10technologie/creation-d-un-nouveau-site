import "./Contact.css"
function Contact (){
return(
   <>
   <h1 className="h1_Cnontact">Contact</h1>
<form >
<label htmlFor="nom">Nom :</label>
<input type="text" className="nom" placeholder="entrer votre nom"/><br/>

<label htmlFor="prenom">Prenom:</label>
<input type="text" className="prenom" placeholder="entrer votre prenom"/><br/>

<label htmlFor="Age">Age:  </label>
<input type="number" className="Age"  min="18" max="50"/><br/>

<label htmlFor="email">Email:</label>
<input type="email" className="email" placeholder="entrer votre email" /><br/>

<label htmlFor="post">post:</label>
<input type="text" className="post" placeholder="entrer le post choisit" /><br/>

<label htmlFor ="file">telecharger PDF :</label>
<input type="file" className="file" placeholder=" telecharger votre cv"/><br/>
<button> Envoyer</button>

</form>


</> 

)





}
export default Contact