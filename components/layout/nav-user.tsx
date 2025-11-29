"use client"


import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { authClient } from "@/lib/auth-client"
import { EllipsisVertical, LogOut, PlusIcon, UserCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

type Session = typeof authClient.$Infer.Session

export function NavUser({ sessions }: { sessions: Session[] | null }) {
  const { isMobile } = useSidebar()
  const { refetch } = authClient.useListOrganizations();

  const { data } = authClient.useSession()
  const user = data?.user;

  const router = useRouter();


  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="size-7 rounded-full grayscale">
                <AvatarImage src={user?.image ?? ""} alt={user?.name ?? ""} />
                <AvatarFallback className="rounded-full">{user?.name.charAt(0) ?? ""}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>

        <TooltipContent align="end">{user?.email}</TooltipContent>
      </Tooltip>

      <DropdownMenuContent
        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg pt-2"
        side={isMobile ? "bottom" : "bottom"}
        align="end"
        sideOffset={4}
      >
        <span className="text-muted-foreground truncate text-xs px-2">
          {user?.email}
        </span>
        <DropdownMenuGroup className="mt-2">
          {sessions?.map((session, index) => <DropdownMenuCheckboxItem key={index} checked={user?.id === session.user.id} onClick={async () => {
            if (user?.id === session.user.id) return;

            await authClient.multiSession.setActive({ sessionToken: session.session.token })

            refetch();
          }}>
            <Avatar className="size-6">
              <AvatarFallback className="size-6 text-[10px]">{session.user.name?.charAt(0)}</AvatarFallback>
            </Avatar>

            <span className="text-sm">
              {session.user.name}
            </span>
          </DropdownMenuCheckboxItem>)}

          <DropdownMenuItem asChild>
            <Link href="/sign-in">
              <Avatar className="size-6">
                <AvatarFallback className="size-6 text-[10px]"><PlusIcon className="size-3 antialiased text-foreground" /></AvatarFallback>
              </Avatar>
              Add account
            </Link>
          </DropdownMenuItem>

        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/account/settings">
              <UserCircle />
              Account
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem variant="destructive" onSelect={async () => {
            await authClient.signOut()

            router.push("/")
          }
          }>
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>

      </DropdownMenuContent>
    </DropdownMenu>
  )
}

