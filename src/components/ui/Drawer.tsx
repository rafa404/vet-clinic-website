import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
interface Props { isOpen:boolean; onClose:()=>void; title:string; children:ReactNode }
export function Drawer({ isOpen, onClose, title, children }: Props) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog=ref.current!
    if(isOpen) dialog.showModal()
    return () => dialog.close()
  },[isOpen])
  return <dialog ref={ref} aria-labelledby="basket-title" onCancel={onClose} onClick={e=>{if(e.target===ref.current) onClose()}}
    className="m-0 ml-auto h-dvh max-h-full w-full max-w-md bg-white text-navy-950 backdrop:bg-navy-950/50">
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b p-4"><h2 id="basket-title" className="font-bold">{title}</h2>
      <button className="step" onClick={onClose} aria-label="Close drawer"><X/></button></div>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </div>
  </dialog>
}
