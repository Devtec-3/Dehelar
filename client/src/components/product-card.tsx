import { Link } from "wouter";
import { Product } from "@/lib/data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/store";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Card className="group overflow-hidden border-none shadow-none hover:shadow-lg transition-all duration-300">
      <CardContent className="p-0 relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        {product.isFeatured && (
          <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Featured
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
           <Button 
            onClick={() => addToCart(product)}
            className="rounded-full bg-white text-black hover:bg-white/90"
            size="icon"
          >
            <Plus className="h-5 w-5" />
          </Button>
          <Link href={`/product/${product.id}`}>
            <Button variant="secondary" className="rounded-full">
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start p-4 bg-card">
        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</div>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-serif font-bold text-lg hover:text-primary transition-colors cursor-pointer line-clamp-1">{product.name}</h3>
        </Link>
        <div className="mt-2 font-medium text-primary">₦{product.price.toLocaleString()}</div>
      </CardFooter>
    </Card>
  );
}
