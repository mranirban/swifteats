import * as React from "react"
import { useParams, Link } from "react-router-dom"
import { Star, Clock, Truck, MapPin, ChevronLeft, Plus, Minus, Leaf, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { restaurants, type FoodItem, type Restaurant } from "@/data/restaurants"
import { useCart } from "@/context/CartContext"

function VegIndicator({ isVeg }: { isVeg: boolean }) {
  return (
    <div className={`inline-flex h-4 w-4 items-center justify-center border-2 rounded-sm shrink-0 ${isVeg ? "border-green-600" : "border-red-600"}`}>
      <div className={`h-1.5 w-1.5 rounded-full ${isVeg ? "bg-green-600" : "bg-red-600"}`} />
    </div>
  )
}

function MenuItemCard({ item, restaurant }: { item: FoodItem; restaurant: Restaurant }) {
  const { items, addItem, updateQuantity } = useCart()
  const cartItem = items.find((c) => c.item.id === item.id)
  const quantity = cartItem?.quantity ?? 0

  return (
    <div className="flex gap-4 py-5 border-b border-border last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <VegIndicator isVeg={item.isVeg} />
          {item.isBestseller && (
            <Badge variant="outline" className="text-amber-600 border-amber-600 text-[10px] h-4 px-1 font-medium">
              Bestseller
            </Badge>
          )}
        </div>
        <h4 className="font-semibold text-sm mb-1 leading-tight">{item.name}</h4>
        <p className="text-primary font-bold text-sm mb-2">₹{item.price}</p>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{item.description}</p>
      </div>
      <div className="flex flex-col items-center gap-2 shrink-0">
        <div className="relative w-24 h-20 rounded-xl overflow-hidden bg-muted">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const t = e.target as HTMLImageElement
              t.src = `https://placehold.co/96x80/f97316/ffffff?text=${encodeURIComponent(item.name.slice(0, 3))}`
            }}
          />
        </div>
        {quantity === 0 ? (
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-xs font-semibold text-primary border-primary hover:bg-primary hover:text-primary-foreground w-24"
            onClick={() => addItem(item, restaurant)}
          >
            <Plus className="h-3 w-3 mr-1" /> ADD
          </Button>
        ) : (
          <div className="flex items-center gap-1 h-7 border border-primary rounded-lg overflow-hidden w-24 justify-between">
            <button
              className="h-full w-7 flex items-center justify-center hover:bg-primary/10 text-primary"
              onClick={() => updateQuantity(item.id, quantity - 1)}
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="text-sm font-bold text-primary">{quantity}</span>
            <button
              className="h-full w-7 flex items-center justify-center hover:bg-primary/10 text-primary"
              onClick={() => addItem(item, restaurant)}
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function RestaurantPage() {
  const { id } = useParams<{ id: string }>()
  const { totalItems, totalPrice } = useCart()
  const restaurant = restaurants.find((r) => r.id === id)
  const [activeFilter, setActiveFilter] = React.useState<"all" | "veg" | "nonveg">("all")

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground text-lg">Restaurant not found</p>
        <Link to="/"><Button>Go Home</Button></Link>
      </div>
    )
  }

  const categories = [...new Set(restaurant.menu.map((item) => item.category))]

  const filteredMenu = restaurant.menu.filter((item) => {
    if (activeFilter === "veg") return item.isVeg
    if (activeFilter === "nonveg") return !item.isVeg
    return true
  })

  const menuByCategory = categories
    .map((cat) => ({ cat, items: filteredMenu.filter((i) => i.category === cat) }))
    .filter((g) => g.items.length > 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-56 md:h-72 bg-muted overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            const t = e.target as HTMLImageElement
            t.src = `https://placehold.co/1200x400/f97316/ffffff?text=${encodeURIComponent(restaurant.name)}`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <Link to="/" className="absolute top-4 left-4">
          <Button variant="secondary" size="sm" className="gap-1 h-8 bg-background/80 backdrop-blur-sm hover:bg-background">
            <ChevronLeft className="h-4 w-4" /> Back
          </Button>
        </Link>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 pb-28">
        {/* Restaurant Info */}
        <Card className="mb-6 shadow-lg">
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">{restaurant.name}</h1>
                <p className="text-sm text-muted-foreground mt-0.5">{restaurant.cuisines.join(", ")}</p>
              </div>
              {restaurant.offer && (
                <Badge className="bg-primary/10 text-primary border-0 text-xs shrink-0">{restaurant.offer}</Badge>
              )}
            </div>

            <div className="flex items-center gap-1 mb-4">
              <div className="flex items-center gap-1 bg-green-600 text-white text-sm font-bold px-2 py-0.5 rounded">
                <Star className="h-3 w-3 fill-white" />
                {restaurant.rating}
              </div>
              <span className="text-sm text-muted-foreground">({restaurant.ratingCount} ratings)</span>
            </div>

            <Separator className="mb-4" />

            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="flex flex-col items-center gap-1 text-center">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-semibold">{restaurant.deliveryTime} min</span>
                <span className="text-xs text-muted-foreground">Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-center">
                <Truck className="h-4 w-4 text-primary" />
                <span className="font-semibold">{restaurant.deliveryFee === 0 ? "Free" : `₹${restaurant.deliveryFee}`}</span>
                <span className="text-xs text-muted-foreground">Delivery fee</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-center">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-semibold">{restaurant.distance}</span>
                <span className="text-xs text-muted-foreground">Distance</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Veg Filter */}
        <div className="flex gap-2 mb-6">
          {(["all", "veg", "nonveg"] as const).map((f) => (
            <Button
              key={f}
              variant={activeFilter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(f)}
              className="rounded-full"
            >
              {f === "all" ? "All" : f === "veg" ? (
                <><Leaf className="h-3 w-3 mr-1 text-green-500" />Veg</>
              ) : (
                <><Flame className="h-3 w-3 mr-1 text-red-500" />Non-Veg</>
              )}
            </Button>
          ))}
        </div>

        {/* Menu */}
        {menuByCategory.map(({ cat, items }) => (
          <div key={cat} className="mb-8">
            <h3 className="scroll-m-20 text-lg font-semibold tracking-tight mb-1">{cat}</h3>
            <p className="text-xs text-muted-foreground mb-3">{items.length} item{items.length !== 1 ? "s" : ""}</p>
            <Card>
              <CardContent className="p-4 divide-y divide-border">
                {items.map((item) => (
                  <MenuItemCard key={item.id} item={item} restaurant={restaurant} />
                ))}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/80 backdrop-blur-sm border-t border-border">
          <div className="mx-auto max-w-3xl">
            <Link to="/cart">
              <Button className="w-full h-12 text-base font-semibold gap-3 shadow-lg">
                <span className="bg-primary-foreground/20 text-primary-foreground rounded px-1.5 py-0.5 text-sm font-bold">
                  {totalItems}
                </span>
                View Cart
                <span className="ml-auto">₹{totalPrice}</span>
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
