import "./Footer.css"
function Footer(){
return(
<>
<footer>
<div className="div_footer">
<div  className="div_header">

<h3><img alt="logo fleur" src="./fleur.png"  width="70px" height="70px"/>Notre objet dans se site c'est de trouver les fleurs qui vous conviennent,c'est a vous de choisir ...</h3>

</div>



<div className="div_body">

<ul>
<li>🏠Acceuil</li>
<li>🌹Fleur</li>
<li>🌷🌷Bouquet</li>
<li>📞📲Contact</li>
</ul>

</div>

<div className="new_letters">
<label htmlFor="Email">New letters:</label>
<input type="email" placeholder="entrer votre email" className="Email"/>
</div>

</div>

<div className="div_icone">
<img src="https://tse2.mm.bing.net/th/id/OIP.jiRQ521UD7i3XxZzYOj5cgHaHa?cb=12&w=980&h=980&rs=1&pid=ImgDetMain&o=7&rm=3" width="70px" height="70px" alt="icone de twitter"/>
<img src="https://tse1.mm.bing.net/th/id/OIP.GXs2WSLR6jqhqTL_m72kpgHaFP?cb=12&w=3507&h=2480&rs=1&pid=ImgDetMain&o=7&rm=3" width="70px" height="70px" alt="icone de youtub"/>
<img src="https://tse3.mm.bing.net/th/id/OIP.IwQZAhjfMToh_4MY3g65ywHaHa?cb=12&w=736&h=736&rs=1&pid=ImgDetMain&o=7&rm=3" width="70px" height="70px" alt="icone d'instegrame"/>
<img src="https://tse4.mm.bing.net/th/id/OIP.GWN566zsDm2sLaZ11uCo2QHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" width="70px" height="70px" alt="icone de facebook"/>

</div>

<div className="copyrhit">
<h4> @Copyrith 2025</h4>
<p>Confidentialité</p>
<p>💕💕 Maroc</p>

</div>
</footer>
</>





)



}
export default Footer