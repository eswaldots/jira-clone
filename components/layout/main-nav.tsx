"use client";

import {
  ChevronDown,
  ChevronRight,
  List,
  UserCircle,
} from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupLabel,
} from "../ui/sidebar";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { authClient } from "@/lib/auth-client";
import { useEffect, useEffectEvent, useState } from "react";

export default function MainNav() {
  const { data } = authClient.useActiveOrganization();
  const projects = useQuery(api.project.get, {
    organizationId: data?.id ?? "",
  });
  const pathname = usePathname();
  const { slug, projectId } = useParams();
  const [isOpen, setIsOpen] = useState(false);

  const set = useEffectEvent((option: boolean) => setIsOpen(option))

  useEffect(() => {
    if (projectId) {
      set(true);
    }
  }, [projectId]);

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === `/${slug}`}>
              <Link href={`/${slug}`}>
                <UserCircle />
                <span>For you</span>
              </Link>
            </SidebarMenuButton>
            <Collapsible open={isOpen} onOpenChange={setIsOpen}>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="group/button cursor-pointer">
                  <List className="group-hover/button:hidden block" />
                  {isOpen ? (
                    <ChevronDown className="group-hover/button:block hidden" />
                  ) : (
                    <ChevronRight className="group-hover/button:block hidden" />
                  )}
                  <span>Projects</span>
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-2">
                <SidebarGroupLabel>Recientes</SidebarGroupLabel>
                {projects?.map((project) => {
                  return (
                    <SidebarMenuButton
                      key={project?._id}
                      isActive={pathname.includes(project?._id)}
                      asChild
                    >
                      <Link href={`/${slug}/project/${project?._id}/list`}>
                        {project.name}
                      </Link>
                    </SidebarMenuButton>
                  );
                })}
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
