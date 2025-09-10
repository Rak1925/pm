import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Heart, Users, Award, Clock, MapPin } from "lucide-react";
import shopInteriorImage from "@/assets/shop-interior.jpg";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Hygiene First",
      description: "We maintain the highest standards of cleanliness and hygiene in all our operations."
    },
    {
      icon: Heart,
      title: "Quality Assured",
      description: "Every piece of meat is carefully selected and inspected for premium quality."
    },
    {
      icon: Users,
      title: "Community Trust",
      description: "Serving our local community with dedication for over two decades."
    },
    {
      icon: Award,
      title: "Expert Butchers",
      description: "Our skilled butchers ensure perfect cuts and proper meat preparation techniques."
    }
  ];

  const milestones = [
    {
      year: "2003",
      title: "Founded",
      description: "Started as a small family business with a commitment to quality."
    },
    {
      year: "2010",
      title: "Expansion",
      description: "Expanded to include live animal sales and premium cuts."
    },
    {
      year: "2018",
      title: "Modernization",
      description: "Upgraded facilities with state-of-the-art refrigeration and hygiene systems."
    },
    {
      year: "2024",
      title: "Digital Presence",
      description: "Launched online presence to better serve our community."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-warm">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Pochalu Mutton Shop
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            For over two decades, we've been the trusted source for premium quality meat in our community. 
            Our commitment to freshness, hygiene, and authentic taste has made us a household name.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-foreground">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Pochalu Mutton Shop began as a dream in 2003, when our founder recognized the need for 
              a reliable source of fresh, high-quality meat in the community. What started as a small 
              neighborhood shop has grown into a trusted institution known for its uncompromising 
              standards and authentic taste.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We source our animals from carefully selected local farms, ensuring not only the best 
              quality but also supporting our farming community. Every cut is prepared by our expert 
              butchers who have honed their skills over decades of experience.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary text-primary-foreground">20+ Years Experience</Badge>
              <Badge className="bg-accent text-accent-foreground">Local Sourcing</Badge>
              <Badge className="bg-secondary">Expert Butchers</Badge>
            </div>
          </div>
          
          <div className="relative">
            <img
              src={shopInteriorImage}
              alt="Pochalu Mutton Shop Interior"
              className="w-full h-80 object-cover rounded-lg shadow-warm"
            />
            <div className="absolute inset-0 bg-gradient-hero rounded-lg opacity-20"></div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl font-bold text-center text-foreground mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="shadow-card hover:shadow-warm transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <value.icon size={48} className="text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl font-bold text-center text-foreground mb-12">
            Our Journey
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-sm text-muted-foreground">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quality Promise */}
        <div className="bg-card rounded-lg shadow-card p-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Our Quality Promise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <Clock size={40} className="text-primary mb-3" />
              <h3 className="font-semibold text-lg mb-2">Fresh Daily</h3>
              <p className="text-sm text-muted-foreground">
                All meat is freshly prepared daily with no preservatives or chemicals.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Shield size={40} className="text-primary mb-3" />
              <h3 className="font-semibold text-lg mb-2">Hygienic Processing</h3>
              <p className="text-sm text-muted-foreground">
                State-of-the-art facilities ensure the highest hygiene standards.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin size={40} className="text-primary mb-3" />
              <h3 className="font-semibold text-lg mb-2">Local Sourcing</h3>
              <p className="text-sm text-muted-foreground">
                All animals are sourced from trusted local farms and suppliers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;