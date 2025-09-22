"use client"

import { RechargeDrawer } from "./rechargeDrawer"

interface Props {
        isDrawerOpen: boolean
        onClose: () => void

}
export default function PriceDrawer({ isDrawerOpen, onClose }: Props) {

        return (
                <div className="min-h-screen bg-background flex items-center justify-center p-4">
                        <RechargeDrawer isOpen={isDrawerOpen} onClose={onClose} />
                </div>
        )
}
