import { Layout } from "@/components/layout";
import { products, Product } from "@/lib/data";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/store";
import { ShoppingBag, ArrowLeft, Star, Share2 } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ProductCard } from "@/components/product-card";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { addToCart } = useCart();
  const id = params?.id;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link href="/shop">
            <Button variant="link">Back to Shop</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Link href="/shop">
          <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
          </Button>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery Mockup */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              {product.isFeatured && (
                <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                  Featured
                </Badge>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-start">
                <h1 className="font-serif text-4xl font-bold mb-2 text-primary">{product.name}</h1>
                <Button variant="ghost" size="icon">
                  <Share2 className="h-5 w-5 text-muted-foreground" />
                </Button>
              </div>
              <p className="text-2xl font-medium text-secondary-foreground mb-4">₦{product.price.toLocaleString()}</p>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <span className="text-sm text-muted-foreground">(24 reviews)</span>
              </div>

              <p className="text-muted-foreground leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 rounded-full h-12 text-lg" 
                  onClick={() => addToCart(product)}
                >
                  <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="rounded-full h-12 w-12 p-0">
                  <Star className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Free shipping on orders over ₦100,000. 30-day return policy.
              </p>
            </div>

            <div className="space-y-4 pt-8">
               <h3 className="font-bold border-b pb-2">Product Details</h3>
               <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm">
                 <li>Premium quality materials</li>
                 <li>Handcrafted finish</li>
                 <li>Authentic design</li>
                 <li>Imported</li>
               </ul>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-3xl font-bold mb-8 text-primary">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
