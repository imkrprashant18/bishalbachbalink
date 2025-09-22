"use client"

import { useState } from "react"
import GetCoinsPage from "@/components/main/first"
import PriceDrawer from "@/components/main/second"

export default function Home() {
  const [open, setOpen] = useState(false)
  const handleDrawer = () => {
    setOpen(false)
  }

  return (
    <>
      {/* Pass a callback to open the drawer */}
      <GetCoinsPage onClick={() => setOpen(true)} />

      {/* Control drawer open/close */}
      <PriceDrawer
        isDrawerOpen={open}
        onClose={handleDrawer}
      />
    </>
  )
}
