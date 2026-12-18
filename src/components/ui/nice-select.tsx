import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Drop-in replacement for a native <select>.
 *
 * Phones open native selects in a plain system dialog that ignores the site's
 * design. NiceSelect keeps the same API (<option>, <optgroup>, value/defaultValue,
 * onChange(e) with e.target.value, name for forms) but renders a styled dropdown.
 *
 * Extra: put data-swatch="#hex" on an <option> to show a colour dot (resistor bands).
 */

const EMPTY = "__nice_empty__";
const toRadix = (v: string) => (v === "" ? EMPTY : v);
const fromRadix = (v: string) => (v === EMPTY ? "" : v);

type Opt = {
  value: string;
  label: React.ReactNode;
  disabled: boolean;
  hidden: boolean;
  swatch?: string | undefined;
};
type Group = { label?: string | undefined; options: Opt[] };

type OptionProps = {
  value?: string | number;
  children?: React.ReactNode;
  disabled?: boolean;
  hidden?: boolean;
  "data-swatch"?: string;
  label?: string;
};

function textOf(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node))
    return textOf(node.props.children);
  return "";
}

function readOption(el: React.ReactElement<OptionProps>): Opt {
  const p = el.props;
  const value = p.value != null ? String(p.value) : textOf(p.children);
  return {
    value,
    label: p.children ?? p.label ?? value,
    disabled: !!p.disabled,
    hidden: !!p.hidden,
    swatch: p["data-swatch"],
  };
}

function collect(children: React.ReactNode): Group[] {
  const groups: Group[] = [];
  let loose: Group | null = null;
  const walk = (nodes: React.ReactNode) => {
    React.Children.forEach(nodes, (child) => {
      if (!React.isValidElement(child)) return;
      if (child.type === React.Fragment) {
        walk((child.props as { children?: React.ReactNode }).children);
        return;
      }
      if (child.type === "optgroup") {
        const props = child.props as { label?: string; children?: React.ReactNode };
        loose = null;
        const g: Group = { label: props.label, options: [] };
        React.Children.forEach(props.children, (o) => {
          if (React.isValidElement<OptionProps>(o) && o.type === "option")
            g.options.push(readOption(o));
        });
        groups.push(g);
        return;
      }
      if (child.type === "option") {
        if (!loose) {
          loose = { options: [] };
          groups.push(loose);
        }
        loose.options.push(readOption(child as React.ReactElement<OptionProps>));
      }
    });
  };
  walk(children);
  return groups;
}

type ChangeLike = {
  target: { value: string; name?: string | undefined };
  currentTarget: { value: string; name?: string | undefined };
};

export type NiceSelectProps = {
  value?: string | number | readonly string[] | undefined;
  defaultValue?: string | number | readonly string[] | undefined;
  onChange?: (event: ChangeLike & React.ChangeEvent<HTMLSelectElement>) => void;
  children?: React.ReactNode;
  className?: string | undefined;
  id?: string | undefined;
  name?: string | undefined;
  disabled?: boolean | undefined;
  required?: boolean | undefined;
  title?: string | undefined;
  "aria-label"?: string | undefined;
  "aria-labelledby"?: string | undefined;
  "aria-invalid"?: boolean | "true" | "false" | undefined;
};

export function NiceSelect({
  value,
  defaultValue,
  onChange,
  children,
  className,
  id,
  name,
  disabled,
  required,
  title,
  ...aria
}: NiceSelectProps) {
  const groups = React.useMemo(() => collect(children), [children]);
  const all = React.useMemo(() => groups.flatMap((g) => g.options), [groups]);

  const controlled = value !== undefined;
  const [inner, setInner] = React.useState<string>(() =>
    defaultValue !== undefined ? String(defaultValue) : (all[0]?.value ?? ""),
  );
  const current = controlled ? String(value) : inner;
  const selected = all.find((o) => o.value === current);
  // An option with value "" that is disabled or hidden acts as a placeholder.
  const placeholder =
    current === "" && selected && (selected.disabled || selected.hidden)
      ? textOf(selected.label)
      : undefined;

  const handle = (raw: string) => {
    const v = fromRadix(raw);
    if (!controlled) setInner(v);
    if (onChange) {
      const target = { value: v, name };
      onChange({ target, currentTarget: target } as ChangeLike &
        React.ChangeEvent<HTMLSelectElement>);
    }
  };

  const radixValue = placeholder !== undefined ? undefined : toRadix(current);

  return (
    <SelectPrimitive.Root
      {...(radixValue !== undefined ? { value: radixValue } : { value: "" })}
      onValueChange={handle}
      disabled={disabled}
    >
      {/* Forms read this field, so FormData gets the real value ("" stays ""). */}
      {name !== undefined && (
        <input
          type="text"
          tabIndex={-1}
          aria-hidden
          name={name}
          value={current}
          required={required}
          disabled={disabled}
          onChange={() => {}}
          className="pointer-events-none absolute h-px w-px opacity-0"
        />
      )}
      <SelectPrimitive.Trigger
        id={id}
        title={title}
        {...aria}
        className={cn(
          "flex h-10 w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 text-left text-sm shadow-sm transition-colors",
          "hover:border-primary/50 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/40",
          "data-[state=open]:border-primary data-[state=open]:ring-2 data-[state=open]:ring-primary/20",
          "data-[placeholder]:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {selected?.swatch && placeholder === undefined && <Swatch color={selected.swatch} />}
          <span className="truncate">
            <SelectPrimitive.Value placeholder={placeholder ?? ""}>
              {placeholder === undefined ? selected?.label : null}
            </SelectPrimitive.Value>
          </span>
        </span>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="h-4 w-4 shrink-0 opacity-60 transition-transform [[data-state=open]_&]:rotate-180" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          collisionPadding={12}
          className={cn(
            "relative z-[80] max-h-[min(22rem,var(--radix-select-content-available-height))] min-w-[var(--radix-select-trigger-width)] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-xl",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
          )}
        >
          <SelectPrimitive.Viewport className="max-h-[inherit] overflow-y-auto overscroll-contain p-1.5">
            {groups.map((g, gi) => (
              <SelectPrimitive.Group key={gi}>
                {g.label && (
                  <SelectPrimitive.Label className="px-2.5 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {g.label}
                  </SelectPrimitive.Label>
                )}
                {g.options
                  .filter((o) => !o.hidden && !(o.value === "" && o.disabled))
                  .map((o) => (
                    <SelectPrimitive.Item
                      key={o.value}
                      value={toRadix(o.value)}
                      disabled={o.disabled}
                      className={cn(
                        "relative flex min-h-10 w-full cursor-pointer select-none items-center gap-2.5 rounded-lg py-2 pl-2.5 pr-9 text-sm outline-hidden transition-colors",
                        "data-[highlighted]:bg-primary/10 data-[highlighted]:text-foreground data-[state=checked]:font-semibold data-[state=checked]:text-primary",
                        "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
                      )}
                    >
                      {o.swatch && <Swatch color={o.swatch} />}
                      <SelectPrimitive.ItemText>{o.label}</SelectPrimitive.ItemText>
                      <SelectPrimitive.ItemIndicator className="absolute right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </SelectPrimitive.ItemIndicator>
                    </SelectPrimitive.Item>
                  ))}
              </SelectPrimitive.Group>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

function Swatch({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      className="inline-block h-4 w-4 shrink-0 rounded-full shadow-inner ring-1 ring-black/15 dark:ring-white/25"
      style={{ background: color }}
    />
  );
}
