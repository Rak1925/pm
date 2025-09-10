import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Users, Shield, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import heroMuttonImage from "@/assets/hero-mutton.jpg";
import liveAnimalsImage from "@/assets/live-animals.jpg";

const Index = () => {
  const productCategories = [
    {
      title: "Premium Cuts",
      description: "Hand-selected premium meat cuts from the finest animals",
      image: "/placeholder.svg",
      items: ["Mutton Leg", "Lamb Shoulder", "Premium Chops"]
    },
    {
      title: "Live Animals",
      description: "Healthy goats and sheep for special occasions",
      image: liveAnimalsImage,
      items: ["Fresh Goats", "Young Lambs", "Festival Special"]
    },
    {
      title: "Daily Fresh",
      description: "Freshly prepared cuts available every morning",
      image: "/placeholder.svg", 
      items: ["Ground Meat", "Curry Cuts", "Bone-in Pieces"]
    }
  ];

  const testimonials = [
    {
      name: "Pamu saicharan",
      rating: 5,
      comment: "Best quality meat in the city! Fresh, hygienic, and the taste is authentic. Been a customer for 5 years.",
      location: "Old saptagiri colony"
    },
    {
      name: "Sunil Sainath Reddy", 
      rating: 5,
      comment: "Pochalu bhai always provides the freshest cuts. Perfect for our family gatherings and festivals.",
      location: "Shatavahana colony"
    },
    {
      name: "Veeragoni srinu",
      rating: 5,
      comment: "Excellent service and quality. The live animals are healthy and the meat preparation is top-notch.",
      location: "Vavilalapalli Area"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "100% Hygienic",
      description: "Maintained under strict hygiene standards"
    },
    {
      icon: Clock,
      title: "Fresh Daily",
      description: "New stock prepared every morning"
    },
    {
      icon: Users,
      title: "20+ Years Trusted",
      description: "Serving the community since 2003"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-warm">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroMuttonImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-hero"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Pochalu Mutton Shop
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-medium animate-fade-in">
            Premium Quality • Fresh Daily • Trusted Since 2003
          </p>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90 animate-fade-in">
            Experience the authentic taste of fresh, locally-sourced mutton and lamb. 
            Your trusted neighborhood source for quality meat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/products">
                View Products <ArrowRight size={20} className="ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-white/10 text-white border-white hover:bg-white hover:text-warm-brown">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <feature.icon size={48} className="text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              Our Product Categories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From premium cuts to live animals, we offer a complete range of fresh, 
              high-quality products to meet all your needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {productCategories.map((category, index) => (
              <Card key={index} className="shadow-card hover:shadow-warm transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-0">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-xl text-foreground mb-2">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {category.description}
                    </p>
                    <ul className="space-y-1 mb-4">
                      {category.items.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/products">
                        Explore {category.title}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Trusted by hundreds of families in our community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.comment}"
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="shadow-warm bg-gradient-meat text-white">
            <CardContent className="p-12 text-center">
              <h2 className="font-serif text-3xl font-bold mb-4">
                Ready to Experience Premium Quality?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Visit our shop today or contact us to place your order. 
                Fresh meat prepared daily with the highest standards of hygiene and quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-warm-brown hover:bg-white/90">
                  <Link to="/contact">
                    Visit Our Shop
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-warm-brown">
                  <Link to="/products">
                    Browse Products
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
