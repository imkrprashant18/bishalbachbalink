"use client"

import { useState, Suspense } from "react"
import { ArrowLeft, HelpCircle, ChevronRight, Edit2, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"
import { useSearchParams, useRouter } from "next/navigation"
import { useUserStore } from "@/store"

function OrderSummaryContent() {
        const [isLoading, setIsLoading] = useState(false)
        const searchParams = useSearchParams()
        const router = useRouter()
        const { username } = useUserStore()

        const amountUSD = searchParams.get("amountUSD")
        const coins = searchParams.get("coins")

        const handlePayNow = () => {
                setIsLoading(true)
                setTimeout(() => {
                        setIsLoading(false)
                        router.push('/payment-success')
                }, 1500)
        }

        return (
                <div className="min-h-screen bg-gray-50 relative pb-24">
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 bg-white shadow-sm border-b">
                                <ArrowLeft className="w-6 h-6 text-gray-700" />
                                <h1 className="text-lg font-semibold text-gray-900">Order Summary</h1>
                                <HelpCircle className="w-6 h-6 text-gray-700" />
                        </div>

                        <div className="p-4 space-y-6">
                                {/* Secure Payment Banner */}
                                <div className="bg-green-50 p-3 flex items-center justify-between rounded-lg">
                                        <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                                        <div className="w-2 h-2 bg-white rounded-full" />
                                                </div>
                                                <span className="text-green-700 font-medium">Secure Payment</span>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-green-700" />
                                </div>

                                {/* Account Section */}
                                <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
                                        <span className="text-lg font-medium text-gray-900">Account</span>
                                        <div className="flex items-center gap-2">
                                                <Avatar className="w-10 h-10">
                                                        <AvatarImage src="/abstract-profile.png" />
                                                        <AvatarFallback>{username[0]}</AvatarFallback>
                                                </Avatar>
                                                <span className="font-medium text-gray-900">{username}</span>
                                        </div>
                                </div>

                                {/* Order Details */}
                                <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                                        <span className="text-lg font-medium text-gray-900">{coins} Coins</span>
                                        <span className="text-lg font-semibold text-gray-900">${amountUSD}</span>
                                </div>

                                {/* Payment Methods */}
                                <div className="space-y-4">
                                        <h2 className="text-lg font-medium text-gray-700">Payment Method</h2>

                                        {/* Add Card Option */}
                                        <div className="flex items-center justify-between p-3 border rounded-lg bg-white hover:bg-gray-50 cursor-pointer">
                                                <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 border rounded flex items-center justify-center">
                                                                <div className="w-4 h-4 border rounded" />
                                                        </div>
                                                        <span className="text-gray-900 font-medium">Add Credit or Debit Card</span>
                                                </div>
                                                <ChevronRight className="w-5 h-5 text-gray-400" />
                                        </div>

                                        {/* Visa Card */}
                                        <div className="flex items-center justify-between p-3 bg-blue-50 border rounded-lg">
                                                <div className="flex items-center gap-3">
                                                        <Image src="/am.png" alt="Visa" className="w-8 h-8 object-contain" height={32} width={32} />
                                                        <span className="text-gray-900">**** **** **** 1005</span>
                                                </div>
                                                <Edit2 className="w-4 h-4 text-gray-500" />
                                        </div>

                                        {/* PayPal Option */}
                                        <div className="flex items-center gap-3 p-3 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer">
                                                <Image src="/paypal.png" alt="PayPal" className="w-8 h-8 object-contain" height={32} width={32} />
                                                <span className="text-gray-900 font-medium">PayPal</span>
                                        </div>
                                </div>

                                {/* Legal Text */}
                                <div className="text-sm text-gray-500 space-y-2">
                                        <p>
                                                By tapping <span className="font-semibold text-gray-900">Pay Now</span> to make a purchase, you
                                                acknowledge that you are purchasing a limited license to access this virtual item subject to our{" "}
                                                <span className="font-semibold text-gray-900">Virtual Items Policy</span>. By using any amount of Coins
                                                within 14 days after the purchase, you acknowledge and confirm that you will no longer be eligible for a
                                                refund.
                                        </p>

                                        <p>
                                                To assess your tax rate in accordance with our{" "}
                                                <span className="font-semibold text-gray-900">Privacy Policy</span>, TikTok detected that your location is{" "}
                                                <span className="font-semibold text-gray-900">United States, Plainfield, Union, New Jersey</span>.
                                        </p>

                                        <div className="flex items-center gap-2 cursor-pointer">
                                                <ChevronDown className="w-4 h-4 text-gray-500" />
                                                <span className="text-gray-500 text-sm">Learn more</span>
                                        </div>
                                </div>

                                {/* Total */}
                                <div className="flex items-center justify-between py-4 border-t border-gray-200">
                                        <span className="text-xl font-semibold text-gray-900">Total</span>
                                        <span className="text-xl font-semibold text-gray-900">${amountUSD}</span>
                                </div>
                        </div>

                        {/* Fixed Pay Now Button */}
                        <div className="fixed bottom-4 left-0 w-full px-4">
                                <Button
                                        onClick={handlePayNow}
                                        disabled={isLoading}
                                        className="w-full h-14 md:h-16 text-lg md:text-xl font-semibold bg-[#FF3965] hover:bg-gray-800 text-white rounded-xl shadow-lg"
                                >
                                        {isLoading ? (
                                                <div className="flex items-center justify-center gap-2">
                                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                        Processing...
                                                </div>
                                        ) : (
                                                "Pay Now"
                                        )}
                                </Button>
                        </div>
                </div>
        )
}

export default function OrderSummary() {
        return (
                <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>}>
                        <OrderSummaryContent />
                </Suspense>
        )
}