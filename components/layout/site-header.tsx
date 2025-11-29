import { PlusIcon, Settings, SidebarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Tooltip, TooltipContent } from "../ui/tooltip"
import { TooltipTrigger } from "@radix-ui/react-tooltip"
import { Kbd } from "../ui/kbd"
import { Input } from "../ui/input"
import NavUserWrapper from "./nav-user-wrapper"

export function SiteHeader() {

  return (
    <header className="bg-sidebar sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-2">
        <SidebarTrigger
          variant="ghost"
          className="h-8 w-8"
          size="icon"
        >
          <SidebarIcon />
        </SidebarTrigger>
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

      <div className="mx-2 ml-auto gap-2 flex items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" className="size-9">
              <Settings className="size-5 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            Settings
          </TooltipContent>
        </Tooltip>
        <NavUserWrapper />
      </div>
    </header>
  )
}
