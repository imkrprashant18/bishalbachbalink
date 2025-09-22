"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, Delete, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { useRouter } from "next/navigation"


interface RechargeDrawerProps {
        isOpen: boolean
        onClose: () => void
}

export function RechargeDrawer({ isOpen, onClose }: RechargeDrawerProps) {
        const router = useRouter()
        const [coinInput, setCoinInput] = useState("") // user input in coins
        const [totalCoins, setTotalCoins] = useState(0)
        const [totalUSD, setTotalUSD] = useState(0)


        const minimumCoins = 30
        const coinRate = 0.00003 // 1 TikTok coin = $0.00003 USD

        // Calculate coins and USD
        useEffect(() => {
                const coins = Number.parseInt(coinInput) || 0
                setTotalCoins(coins)

                const usd = coins * coinRate
                setTotalUSD(usd)
        }, [coinInput])

        const handleNumberPress = (num: string) => {
                if (num === "000") {
                        setCoinInput((prev) => prev + "000")
                } else {
                        setCoinInput((prev) => prev + num)
                }
        }

        const handleDelete = () => {
                setCoinInput((prev) => prev.slice(0, -1))
        }

        const handleRecharge = () => {
                if (totalCoins >= minimumCoins) {
                        console.log("Recharging with coins:", totalCoins, "USD:", totalUSD)
                        onClose()
                        setCoinInput("")
                        router.push(`/confirm-payment?amountUSD=${totalUSD}&coins=${totalCoins}`)
                }
        }

        return (
                <Drawer open={isOpen} onOpenChange={onClose} direction="bottom">
                        <DrawerContent className="max-h-[85vh]">
                                {/* Header */}
                                <DrawerHeader className="flex flex-row items-center justify-between p-4 border-b">
                                        <Button variant="ghost" size="icon" onClick={onClose} className="h-12 w-12">
                                                <ChevronLeft className="h-8 w-8 font-bold" />
                                        </Button>

                                        <DrawerTitle className="text-lg font-semibold">Custom</DrawerTitle>

                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <HelpCircle className="h-5 w-5" />
                                        </Button>
                                </DrawerHeader>

                                <div className="flex-1 p-6 space-y-6">
                                        {/* Coins Display (Main Input Area) */}
                                        <div className="flex-1 bg-gray-200 rounded-lg p-4 min-h-[60px] flex items-center space-x-3">
                                                <div className="relative flex-shrink-0">
                                                        <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center">
                                                                <span className="text-white font-bold text-sm">♪</span>
                                                        </div>
                                                </div>

                                                <motion.span
                                                        key={coinInput}
                                                        initial={{ scale: 0.8, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        className="text-2xl font-bold text-foreground"
                                                >
                                                        {coinInput || "0"}
                                                </motion.span>
                                        </div>

                                        {/* USD Display Below */}
                                        <p className="text-sm text-green-600 font-medium">
                                                {totalUSD.toFixed(2)} USD
                                        </p>

                                        {/* Minimum */}
                                        <p className="text-sm text-pink-500 font-medium">
                                                Minimum: {minimumCoins} Coins
                                        </p>

                                        {/* Number Pad */}
                                        <div className="space-y-3">
                                                {/* Row 1 */}
                                                <div className="grid grid-cols-4 gap-3">
                                                        {["1", "2", "3"].map((num) => (
                                                                <motion.button
                                                                        key={num}
                                                                        whileTap={{ scale: 0.95 }}
                                                                        onClick={() => handleNumberPress(num)}
                                                                        className="h-16 w-16 md:h-20 md:w-20 rounded-lg bg-gray-300 hover:bg-gray-400 
                  text-xl md:text-2xl font-semibold text-foreground flex items-center justify-center active:bg-gray-500"
                                                                >
                                                                        {num}
                                                                </motion.button>
                                                        ))}
                                                        <motion.button
                                                                whileTap={{ scale: 0.95 }}
                                                                onClick={handleDelete}
                                                                className="h-16 w-16 md:h-20 md:w-20 rounded-lg bg-gray-300 hover:bg-gray-400 
                flex items-center justify-center text-foreground active:bg-gray-500"
                                                        >
                                                                <Delete className="h-6 w-6 md:h-7 md:w-7" />
                                                        </motion.button>
                                                </div>

                                                {/* Row 2 */}
                                                <div className="grid grid-cols-4 gap-3">
                                                        {["4", "5", "6"].map((num) => (
                                                                <motion.button
                                                                        key={num}
                                                                        whileTap={{ scale: 0.95 }}
                                                                        onClick={() => handleNumberPress(num)}
                                                                        className="h-16 w-16 md:h-20 md:w-20 rounded-lg bg-gray-300 hover:bg-gray-400 
                  text-xl md:text-2xl font-semibold text-foreground flex items-center justify-center active:bg-gray-500"
                                                                >
                                                                        {num}
                                                                </motion.button>
                                                        ))}
                                                        <motion.button
                                                                whileTap={{ scale: 0.95 }}
                                                                onClick={() => handleNumberPress("000")}
                                                                className="h-16 w-16 md:h-20 md:w-20 rounded-lg bg-gray-300 hover:bg-gray-400 
                text-lg md:text-xl font-semibold text-foreground flex items-center justify-center active:bg-gray-500"
                                                        >
                                                                000
                                                        </motion.button>
                                                </div>

                                                {/* Row 3 */}
                                                <div className="grid grid-cols-4 gap-3">
                                                        {["7", "8", "9", "0"].map((num) => (
                                                                <motion.button
                                                                        key={num}
                                                                        whileTap={{ scale: 0.95 }}
                                                                        onClick={() => handleNumberPress(num)}
                                                                        className="h-16 w-16 md:h-20 md:w-20 rounded-lg bg-gray-300 hover:bg-gray-400 
                  text-xl md:text-2xl font-semibold text-foreground flex items-center justify-center active:bg-gray-500"
                                                                >
                                                                        {num}
                                                                </motion.button>
                                                        ))}
                                                </div>
                                        </div>

                                        {/* Total */}
                                        <div className="flex items-center justify-between py-4 border-t">
                                                <span className="text-xl font-bold text-foreground">Total</span>
                                                <span className="text-xl font-bold text-foreground">{totalCoins} Coins</span>
                                        </div>

                                        {/* Recharge Button */}
                                        <motion.div whileTap={{ scale: 0.98 }} className="pb-4">
                                                <Button
                                                        onClick={handleRecharge}
                                                        disabled={totalCoins < minimumCoins}
                                                        className="w-full h-16 md:h-20 text-lg md:text-xl font-semibold rounded-xl
              bg-[#FF3965] hover:bg-[#FF3965] text-white shadow-lg
              disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                                                >
                                                        <motion.span
                                                                initial={{ opacity: 0.7 }}
                                                                animate={{ opacity: 1 }}
                                                                className="flex items-center space-x-2"
                                                        >
                                                                <span>Recharge</span>
                                                        </motion.span>
                                                </Button>
                                        </motion.div>
                                </div>
                        </DrawerContent>
                </Drawer>
        )
}
