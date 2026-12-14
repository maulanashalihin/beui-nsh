import { Avatar, AvatarGroup as BaseAvatarGroup } from "nsh/base";
import { cn } from "../../lib/utils";

export interface AvatarPerson {
  name: string;
  /** Image URL or asset. Without one, initials show. */
  src?: string;
}

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarGroupProps {
  people: AvatarPerson[];
  size?: AvatarSize;
  /** At most this many avatars show; the rest collapse to an overflow pill. Default: 3 */
  limit?: number;
  className?: string;
}

const SIZE_CLASS: Record<AvatarSize, string> = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-xs",
  lg: "size-12 text-sm",
};

/**
 * be-ui's Avatar + AvatarGroup on NSH's base AvatarGroup: overlapping
 * circles with initials fallback (computed by the base from `name`), and an
 * overflow pill for the people beyond `limit`.
 */
export function AvatarGroup(props: AvatarGroupProps) {
  const sizeClass = SIZE_CLASS[props.size ?? "md"];
  return (
    <BaseAvatarGroup
      limit={props.limit ?? 3}
      overflowClass={cn(sizeClass, "items-center justify-center rounded-full bg-muted font-medium text-foreground")}
      class={cn("flex-row items-center", props.className)}
    >
      <Each of={props.people} key={(person) => person.name}>
        {(person) => {
          const p = person();
          return (
            <Avatar
              name={p.name}
              src={p.src}
              class={cn(
                "-ml-2 rounded-full border-2 border-background first:ml-0",
                sizeClass,
              )}
              imageClass="rounded-full"
              fallbackClass="items-center justify-center rounded-full bg-primary font-medium text-primary-foreground"
            />
          );
        }}
      </Each>
    </BaseAvatarGroup>
  );
}
