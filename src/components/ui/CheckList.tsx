import { CheckIcon } from '@heroicons/react/24/solid'

export default function CheckList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CheckIcon className="mt-1.5 h-4 w-4 flex-none text-leaf" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
