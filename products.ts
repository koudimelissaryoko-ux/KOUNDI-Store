import type { Product } from '../context/AppContext';

// Using provided figma:asset images
import toteBagImg from 'figma:asset/46b69324ad19c8a703de3041660d05bcaabf8d2d.png';
import crochePurseImg from 'figma:asset/c80632046e11f93a97cc2e32d13d6873cdbda988.png';
import photophoreImg from 'figma:asset/7b784352d4a85763dce240aa6b38a4bde24b734e.png';
import knotBagImg from 'figma:asset/1f29f147382139e9a44182ab8b2d4fb8adc230ec.png';
import keychainImg from 'figma:asset/6de118c7eb3110ff0fd16d258bd086db9a0670f9.png';

// New product images
import tieBagImg from 'figma:asset/521bc98fcad5827c14732d825935bfb513182c19.png';
import crochetKeychainsImg from 'figma:asset/d7bddd124abfb2a035497f54d0ba71e2eaae1c46.png';
import scrunchiesImg from 'figma:asset/731bd99939a31b5f3fd4deb59ef79e0b9e50bcb0.png';
import cableAccessoryImg from 'figma:asset/ba6533f882d5ac349426aa04e6b61f6a79bab502.png';
import bottlePlanterImg from 'figma:asset/c7ea72aaa6e42347ecf4d7ad3ecc2fd97ffddbd8.png';

// More new products
import wallHangingImg from 'figma:asset/41f446a8c9b698bc48543b1c445a8128f3ba467e.png';
import starBowlImg from 'figma:asset/4a6a7550be0d783584b029d56ba3ac556a8fdf3f.png';
import bottleCandleImg from 'figma:asset/363a37d4a543b5b40fcda77f56d25c8d1b5a218a.png';
import toteBagFlowersImg from 'figma:asset/954fab92c51c574d0cf5f365ef7648708e588d3e.png';
import crochetMeshBagImg from 'figma:asset/1d5b70704896297c940b19d33d04430bb1186dc1.png';
import hibiscusToteBagImg from 'figma:asset/cd66621a862028c3f44b95fdc907fd1c7b32be51.png';
import crochetShortsImg from 'figma:asset/66965169cbb292ddb76f56cc7dfefb7d20b55297.png';
import grannySatchelImg from 'figma:asset/9c76e7faab0629c3e8de4988d9d153841c1e8b7c.png';

// Latest batch
import terryBagImg from 'figma:asset/cd236b5b60ac71a8687d9d75e30c034ae162cdf4.png';
import denimFlameBagsImg from 'figma:asset/ea11ab3dab11d16411008ef6d64a8ca13b9274e7.png';
import ginghamRuffleBagImg from 'figma:asset/1849b985fcbda12504c68a830dcccf7ba244e89d.png';
import denimScrunchiesImg from 'figma:asset/cdf6e00cc2b24ec32004e1fa126abd6d887c4d76.png';

export const products: Product[] = [
  {
    id: 1,
    name: 'Tote Bag Patchwork',
    price: 15000,
    category: 'Sacs',
    image: toteBagImg,
    description: 'Un tote bag unique réalisé à partir de chutes de tissu imprimé. Chaque pièce est différente, mêlant des motifs renard, floraux et graphiques dans une composition originale. Anse en coton naturel, contenance généreuse. Fait main avec amour à partir de matières récupérées.',
    tags: ['patchwork', 'upcyclé', 'coton', 'imprimé'],
    stock: 8,
  },
  {
    id: 2,
    name: 'Mini Bourses Crochet',
    price: 8500,
    category: 'Accessoires',
    image: crochePurseImg,
    description: 'Une collection de petites bourses crochetées à la main, représentant de mignons personnages : chatons, lapins, et formes rondes. Parfaites comme pochette à monnaie, accessoire ou cadeau original. Réalisées au crochet en coton doux.',
    tags: ['crochet', 'fait main', 'kawaii', 'coton'],
    stock: 15,
  },
  {
    id: 3,
    name: 'Photophores Bouteille',
    price: 12000,
    category: 'Déco',
    image: photophoreImg,
    description: 'Trio de photophores élégants fabriqués à partir de bouteilles en verre récupérées. Découpées et polies à la main, elles diffusent une lumière chaleureuse et naturelle. Vendu en set de 3 hauteurs différentes. Bougies chauffe-plat non incluses.',
    tags: ['verre recyclé', 'bougie', 'déco', 'upcyclé'],
    stock: 5,
  },
  {
    id: 4,
    name: 'Sac Nœud Bicolore',
    price: 18500,
    category: 'Sacs',
    image: knotBagImg,
    description: 'Sac bohème en tissu carreaux et coton vert tendre, avec anse en nœud pour un look unique et décontracté. Doublé intérieur en tissu écossais. Spacieux et tendance, il accompagne toutes vos tenues du quotidien.',
    tags: ['tissu', 'bicolore', 'bohème', 'nœud'],
    stock: 6,
  },
  {
    id: 5,
    name: 'Porte-clés Poisson Crochet',
    price: 5500,
    category: 'Accessoires',
    image: keychainImg,
    description: 'Adorable porte-clés en forme de poisson crocheté orange et blanc, ornementé de perles turquoise et de petits charmes. Fait main avec soin, chaque pièce est légèrement différente. Un accessoire doux et coloré pour vos clés ou votre sac.',
    tags: ['crochet', 'perles', 'fait main', 'accessoire'],
    stock: 20,
  },
  {
    id: 6,
    name: 'Sac Hobo Cravates',
    price: 19000,
    category: 'Sacs',
    image: tieBagImg,
    description: 'Grand sac hobo iconique entièrement réalisé à partir de cravates récupérées, assemblées en patchwork géométrique. Matières soyeuses aux rayures marines, bordeaux et grises — chaque sac est une pièce unique et audacieuse. Anse confortable pour un port épaule.',
    tags: ['cravates', 'patchwork', 'upcyclé', 'soyeux'],
    stock: 3,
  },
  {
    id: 7,
    name: 'Porte-clés Crochet Collection',
    price: 4500,
    category: 'Accessoires',
    image: crochetKeychainsImg,
    description: 'Collection de porte-clés crochetés à la main dans des tons roses et blancs : fraises, cœurs, papillons, nœuds, spirales et fleurs. Chaque modèle est unique, orné de petits nœuds en satin. Un cadeau original et doux pour toutes les occasions.',
    tags: ['crochet', 'rose', 'kawaii', 'cadeau'],
    stock: 30,
  },
  {
    id: 8,
    name: 'Chouchous Crochet Fleuris',
    price: 3500,
    category: 'Accessoires',
    image: scrunchiesImg,
    description: 'Collection de chouchous crochetés en forme de fleurs, déclinés dans une palette de couleurs vives : rouge, vert, orange, lilas, rose, bleu. Chaque chouchou est tricoté à la main en coton doux. Tendance et confortable pour vos coiffures du quotidien.',
    tags: ['crochet', 'cheveux', 'coloré', 'fleur'],
    stock: 25,
  },
  {
    id: 9,
    name: 'Accessoire Câble Crochet',
    price: 3000,
    category: 'Accessoires',
    image: cableAccessoryImg,
    description: 'Charmant accessoire crocheté en forme de feuilles, fleur ou lapin, à clipser sur votre câble, casque ou sac. Disponible en vert nature, rose ou blanc. Une touche de fantaisie artisanale pour personnaliser vos objets du quotidien.',
    tags: ['crochet', 'câble', 'casque', 'décoration'],
    stock: 40,
  },
  {
    id: 10,
    name: 'Mini Terrarium Bouteille',
    price: 14000,
    category: 'Déco',
    image: bottlePlanterImg,
    description: 'Mini terrarium upcyclé fabriqué à partir de bouteilles en verre récupérées, découpées à la main et transformées en petits pots à succulentes. Vendu avec gravier décoratif et petite plante grasse. Un objet déco éco-responsable et poétique.',
    tags: ['verre', 'upcyclé', 'plante', 'terrarium'],
    stock: 7,
  },
  {
    id: 14,
    name: 'Tableau Mural Crochet',
    price: 16500,
    category: 'Déco',
    image: wallHangingImg,
    description: 'Tableau mural crocheté à la main, motifs fleurs et sourires rétro sur fond à carreaux. Décliné en de nombreux coloris vifs et pastels. Chaque pièce est unique, suspendue sur un bâton en bois. Un art mural artisanal plein de pep et de couleur.',
    tags: ['crochet', 'mural', 'fleur', 'rétro', 'déco'],
    stock: 10,
  },
  {
    id: 15,
    name: 'Vide-Poche Étoile Crochet',
    price: 6500,
    category: 'Déco',
    image: starBowlImg,
    description: 'Adorable vide-poche en forme d\'étoile tricoté à la main, en fil de laine bleu marine ou bleu ciel. Parfait pour ranger bagues, bracelets et petits bijoux. Livré avec quelques petits trésors à l\'intérieur. Un cadeau original fait main.',
    tags: ['crochet', 'rangement', 'bijoux', 'étoile'],
    stock: 18,
  },
  {
    id: 16,
    name: 'Verres Bouteille Upcyclés',
    price: 13000,
    category: 'Déco',
    image: bottleCandleImg,
    description: 'Set de 4 verres artisanaux fabriqués à partir de bouteilles de vin recyclées, coupées et poncées à la main. Décorés de motifs floraux et étoilés peints en blanc. Chaque verre est unique. Peuvent aussi servir de bougeoirs ou de petits vases.',
    tags: ['verre', 'upcyclé', 'bouteille', 'peint'],
    stock: 6,
  },
  {
    id: 17,
    name: 'Tote Bag Fleurs Crochet',
    price: 17000,
    category: 'Sacs',
    image: toteBagFlowersImg,
    description: 'Tote bag en toile naturelle orné de grandes fleurs crochetées appliquées à la main, dans des coloris lilas, orange, jaune, vert et rose. Pièce unique pleine de poésie et de légèreté. Anse en tissu solide, contenance idéale pour le quotidien.',
    tags: ['tote', 'fleurs', 'crochet', 'appliqué'],
    stock: 5,
  },
  {
    id: 18,
    name: 'Sac Filet Marin Crochet',
    price: 21000,
    category: 'Sacs',
    image: crochetMeshBagImg,
    description: 'Sac filet au crochet en coton écru naturel, orné de motifs marins crochetés : coquillages, escargot de mer et étoile de mer corail. Un charme pendentif coquillage bleu en prime. Léger, tendance et 100% fait main — votre compagnon de plage ou de promenade.',
    tags: ['crochet', 'filet', 'marin', 'été'],
    stock: 4,
  },
  {
    id: 19,
    name: 'Tote Bag Hibiscus Crochet',
    price: 24000,
    category: 'Sacs',
    image: hibiscusToteBagImg,
    description: 'Grand tote bag crocheté bicolore bleu et blanc, avec motif hibiscus tropical intégré en jacquard. Anses solides en coton bleu. Pièce statement audacieuse, entièrement faite main. Idéal pour toutes vos sorties du quotidien avec style.',
    tags: ['crochet', 'jacquard', 'hibiscus', 'bicolore'],
    stock: 3,
  },
  {
    id: 20,
    name: 'Short Crochet Bicolore',
    price: 28000,
    category: 'Vêtements',
    image: crochetShortsImg,
    description: 'Short crocheté à la main en deux tons : ceinture rose pâle côtelée avec lien de serrage, corps marron chocolat en relief. Élastique intégré pour un confort optimal. Pièce de mode unique et artisanale pour un look bohème affirmé.',
    tags: ['crochet', 'short', 'vêtement', 'bicolore'],
    stock: 2,
  },
  {
    id: 21,
    name: 'Mini Sac Baguette Crochet',
    price: 12500,
    category: 'Sacs',
    image: grannySatchelImg,
    description: 'Mini sac baguette façon "granny square" crocheté en coton vert sauge et blanc cassé, avec anse bicolore rose et vert, ornée d\'une petite fleur rose. Vintage et charmant, parfait pour une soirée ou un événement casual chic.',
    tags: ['crochet', 'baguette', 'granny', 'vintage'],
    stock: 7,
  },
  {
    id: 22,
    name: 'Sac Éponge Patchwork',
    price: 20000,
    category: 'Sacs',
    image: terryBagImg,
    description: 'Grand sac shopper upcyclé fabriqué à partir de serviettes de bain récupérées, découpées en damier bleu-gris et assemblées à la main. Doublé intérieur en coton rayé. Anse longue réglable. Chaque pièce est unique — zéro déchet, 100% style.',
    tags: ['éponge', 'upcyclé', 'serviette', 'patchwork'],
    stock: 4,
  },
  {
    id: 23,
    name: 'Tote Bag Denim Flammes',
    price: 23000,
    category: 'Sacs',
    image: denimFlameBagsImg,
    description: 'Collection de tote bags upcyclés fabriqués à partir de jeans Levi\'s, Dickies et Tommy récupérés, ornés de flammes peintes à la main. Chaque pièce est unique — bleu clair, noir, kaki ou gris. Un accessoire streetwear audacieux et engagé.',
    tags: ['denim', 'jean', 'flammes', 'upcyclé', 'streetwear'],
    stock: 6,
  },
  {
    id: 24,
    name: 'Tote Bag Vichy à Volants',
    price: 17500,
    category: 'Sacs',
    image: ginghamRuffleBagImg,
    description: 'Tote bag en tissu vichy à carreaux orné de volants froncés tout autour — disponible en jaune pâle et lilas. Cousu à la main, il mêle charme cottage et légèreté printanière. Anse longue assortie pour un port épaule ou main.',
    tags: ['vichy', 'volants', 'printemps', 'coton'],
    stock: 8,
  },
  {
    id: 25,
    name: 'Chouchous Jean Upcyclé',
    price: 2500,
    category: 'Accessoires',
    image: denimScrunchiesImg,
    description: 'Chouchous fabriqués à partir de chutes de jeans récupérés : denim uni bleu moyen et denim pois blancs. Élastique intérieur solide et confortable. Un accessoire éco-responsable et tendance pour vos coiffures — chaque lot est légèrement différent.',
    tags: ['jean', 'denim', 'upcyclé', 'chouchou', 'cheveux'],
    stock: 35,
  },
  {
    id: 11,
    name: 'Parure Bijoux Perles',
    price: 9000,
    category: 'Bijoux',
    image: 'https://images.unsplash.com/photo-1558642911-d587891a9430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwaGFuZG1hZGUlMjBqZXdlbHJ5JTIwYWNjZXNzb3JpZXMlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzU0MDQxMzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Parure artisanale composée de perles naturelles et de fils colorés, réalisée à la main. Chaque parure est unique et reflète l\'artisanat africain contemporain. Comprend collier et bracelet assortis.',
    tags: ['perles', 'artisanat', 'coloré', 'parure'],
    stock: 12,
  },
  {
    id: 12,
    name: 'Sac Crochet Bohème',
    price: 22000,
    category: 'Sacs',
    image: 'https://images.unsplash.com/photo-1638584098806-848521c50a34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyb2NoZXQlMjBiYWclMjBhY2Nlc3NvcmllcyUyMGJvaGVtaWFuJTIwc3R5bGV8ZW58MXx8fHwxNzc1NDA0MTQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Grand sac crocheté à la main dans un style bohème chic. Réalisé en coton naturel résistant, ce sac spacieux est idéal pour la plage, le marché ou le quotidien. Son design ouvert et aéré en fait un accessoire de mode incontournable de la saison.',
    tags: ['crochet', 'grand format', 'plage', 'bohème'],
    stock: 4,
  },
  {
    id: 13,
    name: 'Boucles d\'Oreilles Artisanales',
    price: 7500,
    category: 'Bijoux',
    image: 'https://images.unsplash.com/photo-1758974504337-cc6078b1cc42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGVhcnJpbmdzJTIwYmVhZGVkJTIwamV3ZWxyeSUyMG5hdHVyYWwlMjB0b25lc3xlbnwxfHx8fDE3NzU0MDQxNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Boucles d\'oreilles en perles de rocaille et fils dorés, entièrement réalisées à la main. Design contemporain inspiré de l\'artisanat traditionnel, revisité dans un esprit moderne. Légères et confortables pour un port toute la journée.',
    tags: ['perles', 'doré', 'léger', 'contemporain'],
    stock: 18,
  },
];

export const categories = ['Tous', 'Sacs', 'Accessoires', 'Bijoux', 'Déco', 'Vêtements'];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
};