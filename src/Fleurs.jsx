import "./Fleurs.css"
import Body from "./Body"
import Careaux from "./Careaux"
function Fleurs(){
    let box2= [

[
    {image:"https://img.over-blog-kiwi.com/1/40/66/69/20190506/ob_3a9d5b_bouquet-fleurs-roses-fete-meres-interf.jpg",
     titre:"manifique fleurs",
     description:"fleurs pour la fete de mere",
    },

    {image:"https://tse4.mm.bing.net/th/id/OIP.kZQfLJmeQIlU4TMnrkIzMgHaK5?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
      titre:"manifique fleurs",
     description:"fleurs pour la fete de mere",
},
    {image:"https://th.bing.com/th/id/R.91869b1da6e47411d86ea7a34db9f941?rik=ucfQRES54A%2fZHg&riu=http%3a%2f%2fimg.over-blog.com%2f500x375%2f2%2f58%2f86%2f80%2fIza-17%2f1bonnefetemaman.jpg&ehk=W8rKTxhoS2TqItxyfGIIxHeV3baSZn8424X6S66mM3g%3d&risl=&pid=ImgRaw&r=0",
     titre:"manifique fleurs",
     description:"fleurs pour la fete de mere",
},
    {
        image:"https://t3.ftcdn.net/jpg/00/38/07/06/360_F_38070671_shKAqt0ALxSgxQwS1pgIN63ox6va8kgr.jpg",
        titre:"manifique fleurs",
     description:"fleurs pour la fete de mere",

    },
    {
        image:"https://data.pixiz.com/output/user/frame/preview/400x400/8/6/7/3/3253768_dcf3e.jpg",
        titre:"manifique fleurs",
     description:"fleurs pour la fete de mere",

    },



],



[ {image:"https://www.publicdomainpictures.net/pictures/160000/velka/coeur-de-roses-pour-offrir.jpg",
     titre:"Belle fleurs ",
     description:"Fleurs pour la fete d'amour",
    },

    {image:"https://tse4.mm.bing.net/th/id/OIP.Jo3wcsM5-KWWnBiQ90Ry7gHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
     titre:"Belle fleurs ",
     description:"Fleurs pour la fete d'amour",
},
    {image:"https://blumen-stockrahm-moers.de/wp-content/uploads/2021/05/180687205_482691993182365_4724684704864127418_n-1024x1024.jpg",
   titre:"Belle fleurs ",
     description:"Fleurs pour la fete d'amour",
},
    {
        image:"https://www.flowers.ae/cdn/shop/files/DSC01362_1200x.jpg?v=1691065604",
       titre:"Belle fleurs ",
     description:"Fleurs pour la fete d'amour",
    },
    {
        image:"https://th.bing.com/th/id/R.f0d97d0d91af33c21e36457c77e42f47?rik=TdFStLvzartw4w&riu=http%3a%2f%2fwww.fleursdepassion.fr%2fwp-content%2fuploads%2f2017%2f05%2flove-roses-wallpaper_3605.jpg&ehk=FGOQIpOuokCfDFy1ziWAC7zyWgV9AZlzlm89ZvbUFVM%3d&risl=&pid=ImgRaw&r=0",
       titre:"Belle fleurs ",
     description:"Fleurs pour la fete d'amour",

    },
],

[ {image:"https://tse3.mm.bing.net/th/id/OIP.-qr_YJGZKAo_bEDALasaKwHaH5?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
     titre:"Oh fleurs",
     description:"Fleurs pour anniversaire",
    },

    {image:"https://d2gg9evh47fn9z.cloudfront.net/800px_COLOURBOX1711274.jpg",
     titre:"Oh fleurs",
     description:"Fleurs pour anniversaire",
},
    {image:"https://tse4.mm.bing.net/th/id/OIP._2fjAKEVFWSYWoaFCq_vcwHaFQ?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
     titre:"Oh fleurs",
     description:"Fleurs pour anniversaire",
},
    {
        image:"https://textepourdire.com/wp-content/uploads/2024/09/Joyeux-anniversaire.jpg",
        titre:"Oh fleurs",
        description:"Fleurs pour anniversaire",

    },
    {
        image:"https://feliciter.su/wp-content/uploads/2020/03/joyeux-anniversaire-35.jpg",
         titre:"Oh fleurs",
         description:"Fleurs pour anniversaire",

    },
],


[ {image:"https://media.licdn.com/dms/image/v2/D4E22AQFYJ6Qn3rT0Ig/feedshare-shrink_2048_1536/B4EZmcT0UoKcA0-/0/1759264075863?e=2147483647&v=beta&t=HZR0PluAJqN8YAsPm_oDNePUxH6AlRlDylnBeLrHPVo",
     titre:"Flower",
     description:"fleurs pour tous les personnes que vous aimer",
    },

    {image:"https://tse2.mm.bing.net/th/id/OIP.cK3sbw2pRvmUnDXHOJuAtwHaH7?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
      titre:"Flower",
     description:"fleurs pour tous les personnes que vous aimer",
},
    {image:"https://tse3.mm.bing.net/th/id/OIP.j89xXZQVowDDTwELSKqH-QHaHd?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
     titre:"Flower",
     description:"fleurs pour tous les personnes que vous aimer",
},
    {
        image:"https://www.bakirkoybuketcicek.com/uploads/images/19839240601705851247.jpeg",
         titre:"Flower",
     description:"fleurs pour tous les personnes que vous aimer",

    },
    {
        image:"https://mandaleflores.online/wp-content/uploads/2024/02/12531-1-600x947.jpg",
     
        titre:"Flower",
     description:"fleurs pour tous les personnes que vous aimer",

    },
],













    ]
    return(
<>
<Body/>
<div className="video_fleurs">
<iframe src="https://www.youtube.com/embed/OPf0YbXqDm0?list=RDOPf0YbXqDm0&start_radio=1"></iframe>
</div>
{box2.map((carrer,index)=>(

<Careaux
carrer={carrer}
key={index}

/>
))}


</>


    )
}
export default Fleurs