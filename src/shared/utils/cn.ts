/**
 * Merges class names, filtering out falsy values.
 *
 * @example
 * cn("btn", isActive && "btn-active", className)
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
