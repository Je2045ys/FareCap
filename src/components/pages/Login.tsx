"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useNavigate } from "react-router"
import { X } from "lucide-react"
import googleLogo from "../../assets/google-g.png"

type LoginProps = {
  onClose?: () => void
  onSignUpClick?: () => void
}

export function Login({
  onClose,
  onSignUpClick,
}: LoginProps) {
    const navigate = useNavigate()

    const handleSignUp = (e:any) => {
        e.preventDefault();
        if (onSignUpClick) {
          onSignUpClick()
        }
        else {
          navigate('/signup')
        }
    }
  return (
    <div
      className={onClose
        ? "fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
        : "mx-auto w-full max-w-sm px-4 py-12 sm:pt-50"}
      onMouseDown={onClose ? (event) => {
        if (event.target === event.currentTarget) onClose()
      } : undefined}
      role={onClose ? "presentation" : undefined}
    >
      <div className="relative w-full max-w-sm">
      {onClose && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 z-10"
          aria-label="Close login dialog"
          onClick={onClose}
        >
          <X />
        </Button>
      )}
      <Card role={onClose ? "dialog" : undefined} aria-modal={onClose ? true : undefined} aria-labelledby="login-title" className="[--card-spacing:--spacing(8)]">
        <CardHeader>
          <CardTitle id="login-title">Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email-spacing">Email</Label>
                <Input
                  id="email-spacing"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password-spacing">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password-spacing" type="password" required />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full">
            Login
          </Button>
          <div className="flex w-full items-center gap-3 py-1" aria-label="or continue with Google">
            <Separator className="flex-1" />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Or</span>
            <Separator className="flex-1" />
          </div>
          <Button variant="outline" type="button" className="w-full gap-2">
            <img src={googleLogo} alt="" className="size-5 shrink-0" />
            <span>Continue with Google</span>
          </Button>
          <CardAction>
            <span className="pl-12">Don't have an account?</span>
            <Button variant="link" onClick={handleSignUp}>
                Sign Up</Button>
          </CardAction>
        </CardFooter>
      </Card>
      </div>
    </div>
  )
}
