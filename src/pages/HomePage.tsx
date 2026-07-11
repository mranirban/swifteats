import * as React from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Search, Clock, Star, Truck, ChevronRight, Flame } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { restaurants, categories, type Restaurant } from "@/data/restaurants"

function HeroSection({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = React.useState("")
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-background py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="scroll-m-20 text-4xl md:text-6xl font-extrabold tracking-tight text-balance mb-4">
          Delicious food,{" "}
          <span className="text-primary">delivered fast</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
          Order from the best local restaurants with easy, on-demand delivery
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-lg mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search restaurants or cuisine..."
              className="pl-9 h-12 rounded-full text-base shadow-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" className="h-12 rounded-full px-6 shadow-sm">
            Search
          </Button>
        </form>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Truck className="h-4 w-4 text-primary" />
            <span>Free delivery on first order</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-primary" />
            <span>Delivery in 30 mins</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Star className="h-4 w-4 text-primary fill-primary" />
            <span>500+ top restaurants</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function CategoryGrid({ activeCategory, onSelect }: { activeCategory: string; onSelect: (id: string) => void }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight mb-5">What's on your mind?</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => onSelect("")}
          className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all shrink-0 min-w-[80px] ${
            activeCategory === ""
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-card hover:border-primary/50 hover:bg-accent text-foreground"
          }`}
        >
          <span className="text-2xl">🍽️</span>
          <span className="text-xs font-medium">All</span>
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id === activeCategory ? "" : cat.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all shrink-0 min-w-[80px] ${
              activeCategory === cat.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card hover:border-primary/50 hover:bg-accent text-foreground"
            }`}
          >
            <span className="text-2xl">{cat.emoji}</span>
            <span className="text-xs font-medium">{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="group block">
      <Card className="overflow-hidden border-border hover:shadow-lg transition-all duration-200 hover:-translate-y-1 h-full">
        <div className="relative overflow-hidden h-48 bg-muted">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = `https://placehold.co/400x200/f97316/ffffff?text=${encodeURIComponent(restaurant.name)}`
            }}
          />
          {restaurant.offer && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2">
              <span className="text-xs font-semibold text-white">{restaurant.offer}</span>
            </div>
          )}
          {restaurant.isNew && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs">New</Badge>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-base leading-tight group-hover:text-primary transition-colors line-clamp-1">
              {restaurant.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0 bg-green-600 text-white text-xs font-semibold px-1.5 py-0.5 rounded">
              <Star className="h-3 w-3 fill-white" />
              {restaurant.rating}
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
            {restaurant.cuisines.join(", ")}
          </p>
          <Separator className="mb-3" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{restaurant.deliveryTime} mins</span>
            </div>
            <div className="flex items-center gap-1">
              <Truck className="h-3.5 w-3.5" />
              <span>{restaurant.deliveryFee === 0 ? "Free delivery" : `₹${restaurant.deliveryFee} delivery`}</span>
            </div>
            <span>{restaurant.distance}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

function OfferBanner() {
  const offers = [
    { color: "from-orange-500 to-red-500", title: "50% OFF", subtitle: "On your first 5 orders", code: "WELCOME50" },
    { color: "from-purple-500 to-pink-500", title: "Free Delivery", subtitle: "On orders above ₹299", code: "FREEDEL" },
    { color: "from-blue-500 to-cyan-500", title: "₹100 cashback", subtitle: "Use Swifteats Pay", code: "SPAY100" },
  ]

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {offers.map((offer) => (
          <div key={offer.code} className={`rounded-2xl bg-gradient-to-r ${offer.color} p-5 text-white`}>
            <p className="text-2xl font-black mb-1">{offer.title}</p>
            <p className="text-sm opacity-90 mb-2">{offer.subtitle}</p>
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1">
              <span className="text-xs font-bold tracking-wider">USE: {offer.code}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = React.useState("")
  const query = searchParams.get("q") ?? ""

  const handleSearch = (q: string) => {
    if (q) setSearchParams({ q })
    else setSearchParams({})
  }

  const filtered = React.useMemo(() => {
    let list = restaurants
    if (activeCategory) list = list.filter((r) => r.category === activeCategory)
    if (query) {
      const q = query.toLowerCase()
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisines.some((c) => c.toLowerCase().includes(q))
      )
    }
    return list
  }, [activeCategory, query])

  return (
    <div className="min-h-screen bg-background">
      {!query && <HeroSection onSearch={handleSearch} />}
      <CategoryGrid activeCategory={activeCategory} onSelect={setActiveCategory} />
      <OfferBanner />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-5">
          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight flex items-center gap-2">
            {query ? (
              <>Results for "<span className="text-primary">{query}</span>"</>
            ) : activeCategory ? (
              <>
                <Flame className="h-5 w-5 text-primary" />
                {categories.find((c) => c.id === activeCategory)?.name} Restaurants
              </>
            ) : (
              <>
                <Flame className="h-5 w-5 text-primary" />
                Popular near you
              </>
            )}
          </h2>
          {!query && (
            <Button variant="ghost" size="sm" className="text-primary gap-1">
              See all <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No restaurants found</p>
            <p className="text-sm">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
