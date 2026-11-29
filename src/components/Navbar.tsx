import saveCheckIcon from '../assets/save-check.svg'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Button } from './ui/button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './ui/select'
import { useState } from 'react'
import { useNavigate } from 'react-router'

const currencies = [
    {value: "CAD", label: "CAD - C$"},
    {value: "USD", label: "USD - $"},
    {value: "EUR", label: "EUR - €"},
    {value: "GBP", label: "GBP - £"},
]

export function Navbar() {
    const [currency, setCurrency] = useState<string | null>("CAD")
    const navigate = useNavigate()

    const handleLogin = (e:any) => {
        e.preventDefault()
        navigate('/login')
    }
    return (
        <div className='flex items-center px-50 pt-10 gap-155'>
            <h2 className="text-3xl font-bold cursor-pointer">
                FareCap
            </h2>

            <div className='flex items-center gap-10'>
                <Select value={currency}
                        onValueChange={setCurrency}>
                    <SelectTrigger className="w-full rounded-xl w-28">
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

                <Button type='button' className='pl-5 pr-5 hover:grey-800 cursor-pointer' onClick={handleLogin}>
                    Log in</Button>
            </div>
    
        </div>
    )
}   