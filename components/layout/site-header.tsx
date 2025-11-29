"use client"

import { PlusIcon, SidebarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSidebar } from "@/components/ui/sidebar"
import { Tooltip, TooltipContent } from "../ui/tooltip"
import { TooltipTrigger } from "@radix-ui/react-tooltip"
import { Kbd } from "../ui/kbd"
import { Input } from "../ui/input"

export function SiteHeader() {
  const { toggleSidebar } = useSidebar()

  return (
    <header className="bg-sidebar sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              className="h-8 w-8"
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
            >
              <SidebarIcon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Contraer barra lateral <Kbd>[</Kbd></TooltipContent>
        </Tooltip>
      </div>

      <div className="flex items-center gap-2 absolute right-1/2 translate-x-1/2">
        <Tooltip>
          <TooltipTrigger>
            <Input className="w-xl h-8" placeholder="Search" />
          </TooltipTrigger>
          <TooltipContent>
            Search <Kbd>/</Kbd>
          </TooltipContent>
        </Tooltip>
        <Button size="sm">
          <PlusIcon />
          Create</Button>
      </div>
    </header>
  )
}
