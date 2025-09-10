import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";

// Import images from assets
import FreshMuttonLeg from "../assets/fresh_mutton_legs.jpg";
import LambShoulder from "../assets/lamb_shoulder.jpg";
import MuttonChops from "../assets/Mutton_chops.jpg";
import FreshGoatWhole from "../assets/Whole-Goat.jpg";
import LambRibs from "../assets/lamb-ribs.jpg";
import MincedMutton from "../assets/minced_mutton.jpg";

// Images for Live Animals subcategories (replace with actual asset imports)
import SheepImg from "../assets/male_sheep.jpg";
import PottelImg from "../assets/male_sheep.jpg";
import DhoodaImg from "../assets/male_sheep.jpg";
import MekapthuImg from "../assets/male_goat.jpg";
import MarkaImg from "../assets/lady_goat.jpg";
import MekaImg from "../assets/lady_goat.jpg";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Products");

  const categories = [
    "All Products",
    "Premium Cuts",
    "Popular Cuts",
    "Live Animals",
    "Ground Meat",
  ];

 const liveAnimalsSubcategories = [
  { name: "Sheep", image: SheepImg ,price: "₹300/kg"},
  { name: "Pottel", image: PottelImg,price: "₹400/kg" },
  { name: "Dhooda", image: DhoodaImg,price: "₹360/kg" },
  { name: "Mekapthu", image: MekapthuImg ,price: "₹420/kg"},
  { name: "Marka", image: MarkaImg,price: "₹360/kg" },
  { name: "Meka", image: MekaImg ,price: "₹320/kg"},
];

  const products = [
    {
      id: 1,
      name: "Fresh Mutton Leg",
      category: "Premium Cuts",
      price: "₹1000/kg",
      image: FreshMuttonLeg,
      rating: 4.8,
      description: "Tender, fresh mutton leg piece perfect for roasts and curries",
      inStock: true,
      special: false,
    },
    {
      id: 2,
      name: "Lamb Shoulder",
      category: "Premium Cuts",
      price: "₹900/kg",
      image: LambShoulder,
      rating: 4.9,
      description: "Succulent lamb shoulder ideal for slow cooking and traditional dishes",
      inStock: true,
      special: true,
    },
    {
      id: 3,
      name: "Mutton Chops",
      category: "Popular Cuts",
      price: "₹840/kg",
      image: MuttonChops,
      rating: 4.7,
      description: "Premium mutton chops, perfectly cut for grilling and frying",
      inStock: true,
      special: false,
    },
    {
      id: 4,
      name: "Fresh Goat - Whole",
      category: "Live Animals",
      price: "₹750/kg",
      image: FreshGoatWhole,
      rating: 5.0,
      description: "Healthy live goat, perfect for festivals and special occasions",
      inStock: true,
      special: true,
    },
    {
      id: 5,
      name: "Lamb Ribs",
      category: "Popular Cuts",
      price: "₹800/kg",
      image: LambRibs,
      rating: 4.6,
      description: "Tender lamb ribs with excellent marbling for barbecue and roasts",
      inStock: false,
      special: false,
    },
    {
      id: 6,
      name: "Minced Mutton",
      category: "Ground Meat",
      price: "₹1000/kg",
      image: MincedMutton,
      rating: 4.8,
      description: "Fresh ground mutton, perfect for kebabs and traditional preparations",
      inStock: true,
      special: false,
    },
  ];

  // Filter products by category
  const filteredProducts =
    selectedCategory === "All Products"
      ? products
      : selectedCategory === "Live Animals"
      ? [] // We'll show subcategories instead
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-warm">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Premium Products
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our wide selection of fresh, high-quality meat cuts and live animals, 
            all sourced locally and prepared with the utmost care for hygiene and freshness.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-primary" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
      {selectedCategory === "Live Animals" ? (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {liveAnimalsSubcategories.map((sub) => (
      <Card key={sub.name} className="shadow-card hover:shadow-warm transition-shadow duration-300">
        <CardContent className="p-0">
          <div className="relative">
            <img
              src={sub.image}
              alt={sub.name}
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
              Live Animal
            </Badge>
          </div>
          <div className="p-4 flex items-center justify-between">
            <h3 className="font-semibold text-lg text-foreground">{sub.name}</h3>
            <p className="font-bold text-primary text-lg">{sub.price}</p>
          </div>
          <div className="p-4 pt-0">
            <Button 
              variant="default" 
              size="sm"
              className="bg-primary hover:bg-primary/90 w-full"
            >
              <ShoppingCart size={16} className="mr-2" />
              Order Now
            </Button>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
) : 
 (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="shadow-card hover:shadow-warm transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {product.special && (
                      <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                        Special Offer
                      </Badge>
                    )}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-t-lg">
                        <Badge variant="destructive">Out of Stock</Badge>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Badge variant="secondary" className="text-xs mb-2">
                          {product.category}
                        </Badge>
                        <h3 className="font-semibold text-lg text-foreground">{product.name}</h3>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary text-lg">{product.price}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star size={16} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                      <Button 
                        variant="default" 
                        size="sm"
                        disabled={!product.inStock}
                        className="bg-primary hover:bg-primary/90"
                      >
                        <ShoppingCart size={16} className="mr-2" />
                        {product.inStock ? "Order Now" : "Notify Me"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
