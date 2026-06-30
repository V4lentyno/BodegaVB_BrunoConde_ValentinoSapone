import img1 from '../../imgs/1.png';
import img2 from '../../imgs/2.png';
import img3 from '../../imgs/3.png';
import img4 from '../../imgs/4.png';
import img5 from '../../imgs/5.png';
import img6 from '../../imgs/6.png';
import img7 from '../../imgs/7.png';
import img8 from '../../imgs/8.png';
import img9 from '../../imgs/9.png';
import img10 from '../../imgs/10.png';
import img11 from '../../imgs/11.png';
import img13 from '../../imgs/13.png';
import img14 from '../../imgs/14.png';
import img15 from '../../imgs/15.png';
import img16 from '../../imgs/16.png';
import img17 from '../../imgs/17.png';
import img18 from '../../imgs/18.png';
import img19 from '../../imgs/19.png';
import img20 from '../../imgs/20.png';
import img21 from '../../imgs/21.png';
import img22 from '../../imgs/22.png';
import img23 from '../../imgs/23.png';
import img24 from '../../imgs/24.png';
import img25 from '../../imgs/25.png';
import img26 from '../../imgs/26.png';

export const wines = [
  // Línea Joven Premium
  {
    id: 1,
    name: "VB Joven Tannat",
    line: "Joven Premium",
    description: "Expresión vibrante y frutal del Tannat. Notas de frutos negros y un final refrescante.",
    variety: "Tannat",
    price: 620,
    image: img1,
    stock: 24
  },
  {
    id: 2,
    name: "VB Joven Merlot",
    line: "Joven Premium",
    description: "Suave y aterciopelado, con aromas a ciruelas y un toque especiado muy sutil.",
    variety: "Merlot",
    price: 600,
    image: img2,
    stock: 20
  },
  {
    id: 3,
    name: "VB Joven Cabernet Sauvignon",
    line: "Joven Premium",
    description: "Equilibrado y con buen cuerpo, destacando notas de pimiento rojo y frutos del bosque.",
    variety: "Cabernet Sauvignon",
    price: 650,
    image: img3,
    stock: 18
  },
  {
    id: 4,
    name: "VB Joven Syrah",
    line: "Joven Premium",
    description: "Intenso y aromático, con recuerdos a pimienta negra y frutos rojos silvestres.",
    variety: "Syrah",
    price: 630,
    image: img4,
    stock: 15
  },
  {
    id: 5,
    name: "VB Joven Rosé",
    line: "Joven Premium",
    description: "Fresco y vivaz, con una acidez equilibrada y aromas que recuerdan a fresas frescas.",
    variety: "Rosé",
    price: 580,
    image: img5,
    stock: 30
  },
  {
    id: 6,
    name: "VB Joven Sauvignon Blanc",
    line: "Joven Premium",
    description: "Cítrico y herbáceo, ideal para momentos frescos con notas de ruda y pomelo.",
    variety: "Sauvignon Blanc",
    price: 590,
    image: img6,
    stock: 22
  },
  {
    id: 7,
    name: "VB Joven Chardonnay",
    line: "Joven Premium",
    description: "Untuoso y elegante, con aromas a frutas tropicales como el ananá y durazno.",
    variety: "Chardonnay",
    price: 610,
    image: img7,
    stock: 20
  },

  // Línea Reserva
  {
    id: 8,
    name: "VB Reserva Tannat",
    line: "Reserva",
    description: "Potencia y elegancia en armonía, con paso por madera que aporta notas de vainilla.",
    variety: "Tannat",
    price: 980,
    image: img8,
    stock: 12
  },
  {
    id: 9,
    name: "VB Reserva Cabernet Sauvignon",
    line: "Reserva",
    description: "Gran estructura y persistencia, con aromas a tabaco y frutos negros complejos.",
    variety: "Cabernet Sauvignon",
    price: 1020,
    image: img9,
    stock: 10
  },
  {
    id: 10,
    name: "VB Reserva Merlot",
    line: "Reserva",
    description: "Fino y delicado, un reserva que destaca por su suavidad y elegancia en boca.",
    variety: "Merlot",
    price: 950,
    image: img10,
    stock: 14
  },
  {
    id: 11,
    name: "VB Reserva Blend Tinto",
    line: "Reserva",
    description: "Nuestra selección de las mejores uvas tintas de la cosecha, compleja y equilibrada.",
    variety: "Blend",
    price: 1100,
    image: img11,
    stock: 8
  },
  {
    id: 12,
    name: "VB Reserva Chardonnay",
    line: "Reserva",
    description: "Con fermentación en barrica, posee notas de manteca y tostados que lo hacen único.",
    variety: "Chardonnay",
    price: 920,
    image: img13,
    stock: 12
  },
  {
    id: 13,
    name: "VB Reserva Albariño",
    line: "Reserva",
    description: "Floral y mineral, un ejemplar sofisticado con una frescura excepcional.",
    variety: "Albariño",
    price: 970,
    image: img14,
    stock: 10
  },

  // Línea Gran Reserva
  {
    id: 14,
    name: "VB Gran Reserva Tannat",
    line: "Gran Reserva",
    description: "El máximo exponente de nuestra bodega. Poderoso, complejo y de larga guarda.",
    variety: "Tannat",
    price: 1850,
    image: img15,
    stock: 6
  },
  {
    id: 15,
    name: "VB Gran Reserva Blend",
    line: "Gran Reserva",
    description: "Una obra maestra de ensamblaje, con los mejores varietales de cada año.",
    variety: "Blend",
    price: 2100,
    image: img16,
    stock: 5
  },
  {
    id: 16,
    name: "VB Gran Reserva Cabernet Franc",
    line: "Gran Reserva",
    description: "Elegancia pura. Notas de frutos rojos, especias y un final interminable.",
    variety: "Cabernet Franc",
    price: 1950,
    image: img17,
    stock: 6
  },
  {
    id: 17,
    name: "VB Gran Reserva Petit Verdot",
    line: "Gran Reserva",
    description: "Exótico e intenso, un vino para conocedores que buscan algo diferente y potente.",
    variety: "Petit Verdot",
    price: 2200,
    image: img18,
    stock: 4
  },

  // Ediciones Especiales
  {
    id: 18,
    name: "VB Nocturno",
    line: "Edición Especial",
    description: "Cosechado bajo la luna, capturando la esencia más fresca y mística del viñedo.",
    variety: "Blend Especial",
    price: 1600,
    image: img19,
    stock: 10
  },
  {
    id: 19,
    name: "VB Atlántico",
    line: "Edición Especial",
    description: "Influenciado por las brisas marinas, un vino con una mineralidad y frescura salina única.",
    variety: "Tannat Marítimo",
    price: 1450,
    image: img20,
    stock: 12
  },
  {
    id: 20,
    name: "VB Cerro Chato",
    line: "Edición Especial",
    description: "Inspirado en Cerro Chato, Rivera, Uruguay. Cepas antiguas del norte del País.",
    variety: "Viejas Viñas",
    price: 2400,
    image: img21,
    stock: 5
  },
  {
    id: 21,
    name: "VB Horizonte",
    line: "Edición Especial",
    description: "Buscando nuevos límites en el sabor, un blend experimental sorprendente.",
    variety: "Blend Experimental",
    price: 1350,
    image: img22,
    stock: 15
  },
  {
    id: 22,
    name: "VB Naranja",
    line: "Edición Especial",
    description: "Vino blanco vinificado como tinto. Una experiencia sensorial disruptiva y audaz.",
    variety: "Orange Wine",
    price: 1250,
    image: img23,
    stock: 10
  },

  // Espumosos & Dulces
  {
    id: 23,
    name: "VB Espumoso Brut",
    line: "Espumosos & Dulces",
    description: "Burbujas finas y persistentes, ideal para celebraciones con notas a pan tostado.",
    variety: "Espumoso",
    price: 1200,
    image: img24,
    stock: 20
  },
  {
    id: 24,
    name: "VB Espumoso Rosé",
    line: "Espumosos & Dulces",
    description: "Delicado y romántico, con aromas a frambuesas y una frescura envolvente.",
    variety: "Espumoso",
    price: 1300,
    image: img25,
    stock: 18
  },
  {
    id: 25,
    name: "VB Cosecha Tardía",
    line: "Espumosos & Dulces",
    description: "Dulzor natural y concentrado, el compañero perfecto para postres y quesos fuertes.",
    variety: "Dulce Natural",
    price: 1150,
    image: img26,
    stock: 25
  }
];
