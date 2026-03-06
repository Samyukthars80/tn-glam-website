import { useState } from "react";
import { ShoppingCart, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const products = [
  { name: "Pearl Drop Earrings", price: 99 },
  { name: "Gold Hoop Earrings", price: 129 },
  { name: "Butterfly Stud Earrings", price: 79 },
  { name: "Crystal Sparkle Earrings", price: 149 },
  { name: "Minimal Heart Earrings", price: 89 },
  { name: "Classic Round Stud Earrings", price: 69 },
];

const Index = () => {
  const [cartCount, setCartCount] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-primary">TN Glam</h1>
            <p className="text-xs text-muted-foreground">Affordable & Trendy Earrings</p>
          </div>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-muted-foreground">
            <button onClick={() => setActiveSection("home")} className="hover:text-primary transition-colors">Home</button>
            <button onClick={() => setActiveSection("products")} className="hover:text-primary transition-colors">Products</button>
            <button onClick={() => setActiveSection("contact")} className="hover:text-primary transition-colors">Contact</button>
          </nav>
          <button className="relative text-foreground">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-[10px]">
                {cartCount}
              </Badge>
            )}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 text-center px-4">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">TN Glam</h2>
        <p className="text-muted-foreground text-lg">Simple, Stylish & Affordable Earrings</p>
      </section>

      {/* Products */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <h3 className="text-xl font-semibold mb-6 text-foreground">Our Collection</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => (
            <Card key={p.name} className="border border-border shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                <h4 className="font-medium text-foreground text-lg">{p.name}</h4>
                <p className="text-2xl font-bold text-primary">₹{p.price}</p>
                <Button
                  size="sm"
                  onClick={() => setCartCount((c) => c + 1)}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10 text-center">
        <h4 className="text-lg font-bold text-primary mb-1">TN Glam</h4>
        <p className="text-sm text-muted-foreground mb-4">Simple, Stylish & Affordable Earrings</p>
        <div className="flex justify-center gap-4 text-muted-foreground">
          <Instagram size={20} className="hover:text-primary cursor-pointer transition-colors" />
          <MessageCircle size={20} className="hover:text-primary cursor-pointer transition-colors" />
        </div>
      </footer>
    </div>
  );
};

export default Index;
