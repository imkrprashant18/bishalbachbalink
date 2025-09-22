"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { HelpCircle, Shield, ChevronRight, Coins, User } from "lucide-react"
import { useUserStore } from "@/store"

const coinPackages = [
        { coins: 30, price: 0.31 },
        { coins: 100, price: 1.05 },
        { coins: 300, price: 3.15 },
        { coins: 450, price: 4.69 },
        { coins: 650, price: 6.75 },
        { coins: 900, price: 9.35 },
]

const specialPackage = { coins: 5000, price: 51.75 }

interface Props {
        onClick: () => void
}

export default function GetCoinsPage({ onClick }: Props) {
        const [selectedPackage, setSelectedPackage] = useState<number | null>(5000)
        const [username, setUsername] = useState("")
        const { setUsername: setUser } = useUserStore()

        return (
                <div className="min-h-screen bg-gray-50 pb-safe">
                        {/* Header */}
                        <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white px-4 py-6 text-center relative"
                        >
                                <Button variant="ghost" size="icon" className="absolute right-4 top-6">
                                        <HelpCircle className="h-6 w-6 text-gray-600" />
                                </Button>

                                <h1 className="text-2xl font-bold text-gray-900 mb-1">Get Coins</h1>
                                <p className="text-sm text-gray-500">You are visiting: tiktok.com/coin</p>

                                <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="flex items-center justify-center gap-2 mt-4"
                                >
                                        <Shield className="h-4 w-4 text-green-500" />
                                        <span className="text-sm text-green-600 font-medium">Secure payment</span>
                                        <ChevronRight className="h-4 w-4 text-green-500" />
                                </motion.div>
                        </motion.div>

                        <div className="px-4 space-y-6">
                                {/* Username Input */}
                                <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="bg-white rounded-lg p-4 flex items-center gap-3 shadow-sm"
                                >
                                        <User className="h-5 w-5 text-gray-500" />
                                        <Input
                                                type="text"
                                                placeholder="Enter your username"
                                                value={username}
                                                onChange={(e) => {
                                                        setUsername(e.target.value)
                                                        setUser(e.target.value)
                                                }}
                                                className="border-none shadow-none focus-visible:ring-0 text-gray-900 placeholder-gray-400"
                                        />
                                </motion.div>

                                {/* Balance */}
                                <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="bg-white rounded-lg p-4 mt-2"
                                >
                                        <div className="flex items-center gap-2">
                                                <span className="text-lg font-semibold text-gray-900">Balance:</span>
                                                <div className="flex items-center gap-1">
                                                        <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                                                                <Coins className="h-3 w-3 text-white" />
                                                        </div>
                                                        <span className="text-lg font-bold text-gray-900">6,239</span>
                                                </div>
                                        </div>
                                </motion.div>

                                {/* Recharge Section */}
                                <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="bg-white rounded-lg p-4"
                                >
                                        <div className="flex items-center justify-between mb-3">
                                                <h2 className="text-lg font-semibold text-gray-900">Recharge</h2>
                                                <div className="flex items-center gap-1 text-gray-500">
                                                        <span className="text-sm">Recharge on app</span>
                                                        <ChevronRight className="h-4 w-4" />
                                                </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-[#FF3965]">
                                                <span className="text-sm font-medium">
                                                        Save around 25% compared to recharging on the app.
                                                </span>
                                                <HelpCircle className="h-4 w-4" />
                                        </div>
                                </motion.div>

                                {/* Coin Packages Grid */}
                                <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                        className="grid grid-cols-3 gap-3 "
                                >
                                        {coinPackages.map((pkg, index) => (
                                                <motion.div
                                                        key={pkg.coins}
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.7 + index * 0.1 }}
                                                        whileTap={{ scale: 0.95 }}
                                                >
                                                        <Card
                                                                className={`text-center cursor-pointer transition-all hover:shadow-md ${selectedPackage === pkg.coins
                                                                        ? "ring-2 ring-[#FF3965] bg-pink-50"
                                                                        : "bg-gray-100"
                                                                        }`}
                                                                onClick={() => setSelectedPackage(pkg.coins)}
                                                        >
                                                                <div className="flex items-center justify-center gap-1">
                                                                        <div className="w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                                                                                <Coins className="h-2.5 w-2.5 text-white" />
                                                                        </div>
                                                                        <span className="font-bold text-gray-900">{pkg.coins}</span>
                                                                </div>
                                                                <p className="text-sm text-gray-600">$ {pkg.price.toFixed(2)}</p>
                                                        </Card>
                                                </motion.div>
                                        ))}
                                </motion.div>

                                {/* Special Package */}
                                <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.9 }}
                                        className="grid grid-cols-3 gap-3"
                                >
                                        <motion.div whileTap={{ scale: 0.95 }}>
                                                <Card
                                                        className={`h-28 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md ${selectedPackage === specialPackage.coins
                                                                ? "ring-2 ring-[#FF3965] bg-pink-50"
                                                                : "bg-gray-100"
                                                                }`}
                                                        onClick={() => setSelectedPackage(specialPackage.coins)}
                                                >
                                                        <div className="flex items-center justify-center gap-1">
                                                                <div className="w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                                                                        <Coins className="h-2.5 w-2.5 text-white" />
                                                                </div>
                                                                <span className="font-bold text-gray-900">
                                                                        {specialPackage.coins.toLocaleString()}
                                                                </span>
                                                        </div>
                                                        <p className="text-sm text-gray-600">
                                                                $ {specialPackage.price.toFixed(2)}
                                                        </p>
                                                </Card>
                                        </motion.div>
                                </motion.div>
                        </div>

                        {/* Bottom Recharge Button */}
                        <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                                className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t"
                        >
                                <Button
                                        className="w-full bg-[#FF3965] hover:bg-[#FF3965] text-white py-4 text-lg font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                        size="lg"
                                        disabled={!username.trim()} // disable if no username
                                        onClick={onClick}
                                >
                                        <Shield className="h-5 w-5 mr-2" />
                                        Recharge
                                </Button>
                        </motion.div>
                </div>
        )
}
