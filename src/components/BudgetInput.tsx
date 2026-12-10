import { Input } from "./ui/input"

export function BudgetInput() {
  return (
    <div className="relative w-full">
      <Input
        id="floating-budget"
        type="number"
        placeholder=" "
        className="peer [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <label
        htmlFor="floating-budget"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-4xl bg-transparent px-1 text-sm text-muted-foreground transition-all duration-200
          peer-focus:top-0 peer-focus:bg-background peer-focus:text-primary peer-focus:text-xs
          peer-[:not(:placeholder-shown)]:bg-background
          peer-[:not(:placeholder-shown)]:top-0
          peer-[:not(:placeholder-shown)]:text-xs"
      >
        Budget
      </label>
    </div>
  )
}
