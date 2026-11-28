import { useEffect, useRef } from 'react'

interface ModalProps {
    isOpen: boolean
    children: React.ReactElement
}

const Modal = ({ isOpen, children }: ModalProps) => {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!isOpen) {
            return
        }
        const dialog = ref.current
        // Null protection
        if (!dialog) {
            return
        }
        dialog.showModal()
        return () => {
            dialog.close()
        }
    }, [isOpen])

    return (
        <dialog ref={ref}>{children}</dialog>
    )
}

export default Modal