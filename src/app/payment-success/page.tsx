"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

const PaymentSuccess = () => {
        const [currentStep, setCurrentStep] = useState(0)

        useEffect(() => {
                const timer1 = setTimeout(() => setCurrentStep(1), 500)
                const timer2 = setTimeout(() => setCurrentStep(2), 1000)
                const timer3 = setTimeout(() => setCurrentStep(3), 1500)

                return () => {
                        clearTimeout(timer1)
                        clearTimeout(timer2)
                        clearTimeout(timer3)
                }
        }, [])

        // Step 0: American Express Logo
        if (currentStep === 0) {
                return (
                        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                                <div className="flex flex-col items-center">
                                        <div className="w-32 h-24 relative">
                                                <Image src="/am.png" alt="American Express" fill className="object-contain" />
                                        </div>
                                </div>
                                {/* TikTok watermark */}
                                <div className="fixed bottom-4 right-4">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 flex items-center justify-center">
                                                <span className="text-white text-xs font-bold">♪</span>
                                        </div>
                                </div>
                        </div>
                )
        }

        // Step 1: Processing Payment
        if (currentStep === 1) {
                return (
                        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                                <div className="flex flex-col items-center space-y-6">
                                        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                        <div className="text-center">
                                                <h2 className="text-xl font-semibold text-gray-800 mb-2">Processing your payment</h2>
                                                <p className="text-gray-600">This could take a few seconds</p>
                                        </div>
                                </div>
                                {/* TikTok watermark */}
                                <div className="fixed bottom-4 right-4">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 flex items-center justify-center">
                                                <span className="text-white text-xs font-bold">♪</span>
                                        </div>
                                </div>
                        </div>
                )
        }

        // Step 2: Checking Account Security
        if (currentStep === 2) {
                return (
                        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                                <div className="flex flex-col items-center space-y-6">
                                        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                        <div className="text-center">
                                                <h2 className="text-xl font-semibold text-gray-800 mb-2">Checking account security</h2>
                                                <p className="text-gray-600">This could take a few seconds</p>
                                        </div>
                                </div>
                                {/* TikTok watermark */}
                                <div className="fixed bottom-4 right-4">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 flex items-center justify-center">
                                                <span className="text-white text-xs font-bold">♪</span>
                                        </div>
                                </div>
                        </div>
                )
        }

        // Step 3: Payment Success
        return (
                <div className="min-h-screen bg-green-50 flex items-center justify-center">
                        <div className="text-center">
                                <div className="w-32 h-32  l flex items-center justify-center mx-auto mb-4">
                                        <Image alt="Payment Success" width={128} height={128} src="/am.png" className="" />
                                </div>
                        </div>
                </div>
        )
}

export default PaymentSuccess
