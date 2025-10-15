import "./Bouquet.css"
import Careaux from "./Careaux"
function Bouquet(){
    let box3= [

[
    {image:"https://th.bing.com/th/id/R.4b3f5cb55452ff4cf905fa8418a0d916?rik=cfHJo3M%2fKb9YsQ&riu=http%3a%2f%2fwww.fleursdepassion.fr%2fwp-content%2fuploads%2f2017%2f04%2f72Fu_BJDvNGOsCOVk6RyfluizYQ.jpg&ehk=Hxppm5B9GWxq8qjfVyTjeGw7EDRIpoHlnZApiqiouCg%3d&risl=&pid=ImgRaw&r=0",
     titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
    },

    {image:"https://jollyflorist.com/Content/images/products/the%20parfume%20bouquet%20jolly%20florist.jpg",
       titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
},
    {image:"https://tse3.mm.bing.net/th/id/OIP.GGvi8J5W8wCFb_LzfENvhAHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
     titre:"manifique fleurs",
     description:"fleurs pour la fete de mere",
},
    {
        image:"https://www.carinefleurs.fr/wp-content/uploads/2021/01/Berenice-Roses-rouges-et-blanches-1.jpg",
         titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",

    },
    {
        image:"https://i.123fleurs.com/18/images/produits/bouquet-de-fleurs-roses-eclat-d-amour-livraison-de-fleurs-550x550-25310.jpg",
          titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",

    },



],



[ {image:"https://yes.ua/img/gigant/flowers/Y0011.png",
      titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
    },

    {image:"https://www.geliusalonas.lt/wp-content/uploads/2019/06/Perlai-600x600.gif",
       titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
},
    {image:"https://www.le-jardin-artificiel.fr/wp-content/uploads/2023/04/bouquet-de-rose-blanche-tissu.jpg",
     titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
},
    {
        image:"https://th.bing.com/th/id/R.71920fd62ba66ca46111c47ebd872ddc?rik=6luFPuLCRPB%2fgw&pid=ImgRaw&r=0",
         titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
    },
    {
        image:"https://cdn11.bigcommerce.com/s-f4i4ivgp6d/images/stencil/664x848/products/350/1100/3645810B-0F03-4D46-A4D6-301B18DFE70E__88979.1697821246.jpg?c=1",
         titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",

    },
],

[ {image:"https://cdn.shopify.com/s/files/1/0684/7433/9577/products/elegance-white-roses-bouquet-with-cake_3.jpg?v=1709917726&width=1000&height=1000&crop=center",
       titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
    },

    {image:"https://florahorizonte.com.br/wp-content/uploads/2021/01/MG_0178-4.jpg",
       titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
},
    {image:"https://www.homelandflorists.co.uk/app/uploads/2021/11/12-Blue-Roses-m-scaled.jpg",
      titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
},
    {
        image:"https://th.bing.com/th/id/R.b7953d7544fde11382f182e727bf62e4?rik=I2ecrk%2bIB%2f%2f%2fqw&pid=ImgRaw&r=0",
         titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",

    },
    {
        image:"https://tse4.mm.bing.net/th/id/OIP.l96wyddBi5yNsilMLGEeaAHaJP?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
           titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
    },
],


[ {image:"https://blooming.com.my/wp-content/uploads/2020/12/BF11Z.jpg",
       titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
    },

    {image:"https://i5.walmartimages.com/seo/Two-Dozen-Orange-Roses-Beautiful-Fresh-Cut-Flowers-Express-Delivery_6913ce86-d27d-4f3c-b170-e22ad5fdf4f4_1.f6ff26cf53925ee9a4b2768986e495f6.png",
       titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
},
    {image:"https://cdn.globalrose.com/assets/img/prod/dozen-orange-roses-at-your-door-delivery-globalrose.png",
     titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",
},
    {
        image:"https://tse4.mm.bing.net/th/id/OIP.kQp3UJCCgDJt3A-qzVJClQAAAA?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
           titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",

    },
    {
        image:"https://cdn.globalrose.com/assets/img/prod/big-bouquets-of-orange-roses-two-dozen-freshest-flowers-globalrose.png",
     
       titre:"manifique  bouquet de fleurs",
     description:"A vous de choisir",

    },
],













    ]
    return(
<>
<h1 className="h1_bouqets">"Un bouquet de fleurs est un doux langage sans mots, qui exprime l’amour, la joie ou le réconfort avec élégance."</h1>
<div className ="video_bouquet ">
<iframe  src="https://www.youtube.com/embed/ZbZSe6N_BXs?list=RDZbZSe6N_BXs&start_radio=1"
  title="YouTube video player"></iframe>
  </div>
{box3.map((carrer,index3)=>(

<Careaux
carrer={carrer}
key={index3}

/>
))}


</>


    )
}
export default Bouquet