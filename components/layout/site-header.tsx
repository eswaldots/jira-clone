import { PlusIcon, Settings, SidebarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Kbd } from "../ui/kbd";
import { Input } from "../ui/input";
import NavUserWrapper from "./nav-user-wrapper";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import IssueForm from "./projects/issue/issue-form";

export function SiteHeader() {
  return (
    <header className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <SidebarTrigger variant="ghost" className="h-8 w-8" size="icon">
              <SidebarIcon />
            </SidebarTrigger>
          </TooltipTrigger>
          <TooltipContent align="start">
            Toggle sidebar <Kbd>[</Kbd>
          </TooltipContent>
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
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <PlusIcon />
              Create
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[80vh] overflow-y-scroll">
            <DialogTitle>Create new work item</DialogTitle>
            <IssueForm />
          </DialogContent>
        </Dialog>
      </div>

      <div className="mx-2 ml-auto gap-2 flex items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" className="size-9">
              <Settings className="size-5 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Settings</TooltipContent>
        </Tooltip>
        <NavUserWrapper />
      </div>
    </header>
  );
}
