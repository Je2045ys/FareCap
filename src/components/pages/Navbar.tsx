import saveCheckIcon from '../../assets/save-check.svg'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Button } from '../ui/button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select'
import { useState } from 'react'
import { useNavigate } from 'react-router'

const currencies = [
    {value: "CAD", label: "CAD - C$"},
    {value: "USD", label: "USD - $"},
    {value: "EUR", label: "EUR - €"},
    {value: "GBP", label: "GBP - £"},
]

type NavbarProps = {
    onLoginClick: () => void
    onHomeClick: () => void
}

export function Navbar({ onLoginClick, onHomeClick }: NavbarProps) {
    const [currency, setCurrency] = useState<string | null>("CAD")
    const navigate = useNavigate()
    return (
        <header className='mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pt-6 sm:px-6 lg:px-8'>
            <button className="text-3xl font-bold cursor-pointer" onClick={() => {
                navigate('/')
                onHomeClick()
            }}>
                FareCap
            </button>

            <div className='flex items-center gap-2 sm:gap-4'>
                <Select value={currency}
                        onValueChange={setCurrency}>
                    <SelectTrigger className="w-24 rounded-xl sm:w-28">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {currencies.map(({ value , label }) => 
                            <SelectItem key={value} value={value}>
                                {label}
                            </SelectItem> 
                        )}
                    </SelectContent>
                </Select>
                <HoverCard>
                    <HoverCardTrigger delay={100} closeDelay={200}>
                        <img src={saveCheckIcon} alt="Saved" className='cursor-pointer'/>
                    </HoverCardTrigger>
                    <HoverCardContent>Click to view your saved trips</HoverCardContent>
                </HoverCard>

                <Button type='button' className='pl-5 pr-5 hover:grey-800 cursor-pointer' onClick={onLoginClick}>
                    Log in</Button>
            </div>
    
        </header>
    )
}   
