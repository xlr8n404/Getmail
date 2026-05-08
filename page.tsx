'use client'

import { motion } from 'framer-motion'
import { Search, User, Heart, House, Compass, Package } from 'lucide-react'

const products = [
  {
    title: 'Netflix Premium',
    price: '৳299/month',
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Spotify Premium',
    price: '৳149/month',
    image: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Gaming Headset',
    price: '৳2499',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'NordVPN',
    price: '৳199/month',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop'
  }
]

const categories = [
  'All',
  'Online Products',
  'Gadgets',
  'Gaming',
  'Netflix',
  'Spotify',
  'VPN',
  'AI Tools'
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F5F3] text-[#262625] pb-28">
      <div className="max-w-md mx-auto px-4 pt-6">

        <div className="flex items-center gap-3">
          <div className="flex-1 bg-white/70 backdrop-blur-xl rounded-full px-4 py-3 shadow-sm flex items-center gap-2">
            <Search size={18} />
            <input
              placeholder="Search products..."
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          <button className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center">
            <User size={20} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-8">
          <h1 className="text-4xl font-bold tracking-tight">
            New Arrivals
          </h1>

          <button className="px-4 py-2 rounded-full bg-[#262625] text-white text-sm">
            Filter
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto mt-6 no-scrollbar">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={
                i === 0
                  ? 'px-5 py-2 rounded-full bg-[#262625] text-white whitespace-nowrap'
                  : 'px-5 py-2 rounded-full bg-[#E7E7E4] whitespace-nowrap'
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          {products.map((product) => (
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              key={product.title}
              className="rounded-[28px] overflow-hidden bg-white shadow-md"
            >
              <div className="relative aspect-[9/16]">
                <img
                  src={product.image}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
                  <h3 className="font-semibold text-lg">
                    {product.title}
                  </h3>

                  <p className="text-sm text-white/80">
                    {product.price}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[92%] max-w-md bg-white/80 backdrop-blur-xl rounded-full shadow-xl px-5 py-4">
        <div className="flex justify-between">
          <NavItem icon={<House size={20} />} active />
          <NavItem icon={<Compass size={20} />} />
          <NavItem icon={<Heart size={20} />} />
          <NavItem icon={<Package size={20} />} />
          <NavItem icon={<User size={20} />} />
        </div>
      </nav>
    </main>
  )
}

function NavItem({
  icon,
  active
}: {
  icon: React.ReactNode
  active?: boolean
}) {
  return (
    <button
      className={
        active
          ? 'w-11 h-11 rounded-full bg-[#262625] text-white flex items-center justify-center'
          : 'w-11 h-11 rounded-full flex items-center justify-center text-[#555]'
      }
    >
      {icon}
    </button>
  )
}