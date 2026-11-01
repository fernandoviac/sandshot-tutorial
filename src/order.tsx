import { Button } from "./button";

// The order of a guest: its lines, its total and the button that pays.
export function Order({ lines, total }: { lines: [string, string][]; total: string }) {
  return (
    <div className="w-80 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h3 className="font-semibold text-zinc-900">Your order</h3>
      <dl className="mt-4 mb-5 space-y-2 text-sm text-zinc-600">
        {lines.map(([name, price]) => (
          <div key={name} className="flex justify-between"><dt>{name}</dt><dd>{price}</dd></div>
        ))}
        <div className="flex justify-between border-t border-zinc-200 pt-3 text-base font-semibold text-zinc-900"><dt>Total</dt><dd>{total}</dd></div>
      </dl>
      <Button wide>Pay {total}</Button>
    </div>
  );
}
