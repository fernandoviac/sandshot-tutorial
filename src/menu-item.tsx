import { Button } from "./button";

// One drink or dish of the menu, with the button that orders it.
export function MenuItem({ name, price, words }: { name: string; price: string; words: string }) {
  return (
    <div className="w-72 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="h-32 bg-gradient-to-br from-amber-100 via-orange-200 to-amber-700" />
      <div className="p-5">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-zinc-900">{name}</h3>
          <p className="font-semibold text-zinc-900">{price}</p>
        </div>
        <p className="mt-1 mb-4 text-sm text-zinc-500">{words}</p>
        <Button wide>Add to order</Button>
      </div>
    </div>
  );
}
