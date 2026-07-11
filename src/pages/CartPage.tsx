import { Link } from "react-router-dom"
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useCart } from "@/context/CartContext"
import * as React from "react"

export function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, totalPrice, cartRestaurant } = useCart()
  const [coupon, setCoupon] = React.useState("")
  const [appliedCoupon, setAppliedCoupon] = React.useState<string | null>(null)
  const [ordered, setOrdered] = React.useState(false)

  const deliveryFee = cartRestaurant?.deliveryFee ?? 0
  const platformFee = 5
  const discount = appliedCoupon === "WELCOME50" ? Math.floor(totalPrice * 0.1) : 0
  const grandTotal = totalPrice + deliveryFee + platformFee - discount

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === "WELCOME50") {
      setAppliedCoupon("WELCOME50")
    }
  }

  const handlePlaceOrder = () => {
    setOrdered(true)
    clearCart()
  }

  if (ordered) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-7xl mb-6">🎉</div>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight mb-3">Order Placed!</h2>
          <p className="text-muted-foreground mb-6">
            Your order has been placed successfully. Your food is being prepared and will arrive in 30-40 minutes.
          </p>
          <Link to="/">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <ShoppingCart className="h-20 w-20 mx-auto mb-6 text-muted-foreground/30" />
          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">
            Looks like you haven't added any items yet. Browse our restaurants to get started.
          </p>
          <Link to="/">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Explore Restaurants
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to={cartRestaurant ? `/restaurant/${cartRestaurant.id}` : "/"}>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">Your Cart</h1>
            {cartRestaurant && (
              <p className="text-sm text-muted-foreground">{cartRestaurant.name}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardContent className="p-0">
                {items.map((cartItem, idx) => (
                  <div key={cartItem.item.id}>
                    <div className="flex gap-4 p-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                        <img
                          src={cartItem.item.image}
                          alt={cartItem.item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const t = e.target as HTMLImageElement
                            t.src = `https://placehold.co/64x64/f97316/ffffff?text=F`
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-sm line-clamp-1">{cartItem.item.name}</p>
                            <p className="text-primary font-bold text-sm mt-0.5">₹{cartItem.item.price}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground hover:text-destructive shrink-0"
                            onClick={() => removeItem(cartItem.item.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-1 h-7 border border-primary rounded-lg overflow-hidden">
                            <button
                              className="h-full w-7 flex items-center justify-center hover:bg-primary/10 text-primary"
                              onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold text-primary">{cartItem.quantity}</span>
                            <button
                              className="h-full w-7 flex items-center justify-center hover:bg-primary/10 text-primary"
                              onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="font-bold text-sm">₹{cartItem.item.price * cartItem.quantity}</p>
                        </div>
                      </div>
                    </div>
                    {idx < items.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Coupon */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">Apply Coupon</span>
                </div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded-lg px-3 py-2">
                    <div>
                      <Badge className="bg-green-600 text-white text-xs mb-0.5">{appliedCoupon}</Badge>
                      <p className="text-xs text-green-700 dark:text-green-400">Coupon applied! ₹{discount} saved</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => setAppliedCoupon(null)}>
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter coupon code (try WELCOME50)"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      className="h-9 text-sm uppercase"
                    />
                    <Button variant="outline" size="sm" className="h-9 shrink-0" onClick={handleApplyCoupon}>
                      Apply
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <Card className="sticky top-20">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Item total</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery fee</span>
                    <span className={deliveryFee === 0 ? "text-green-600 font-medium" : ""}>
                      {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Platform fee</span>
                    <span>₹{platformFee}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Coupon discount</span>
                      <span>- ₹{discount}</span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between font-bold text-base">
                  <span>Grand Total</span>
                  <span>₹{grandTotal}</span>
                </div>

                <Button className="w-full h-11 font-semibold" onClick={handlePlaceOrder}>
                  Place Order · ₹{grandTotal}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By placing your order, you agree to our Terms of Service
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
