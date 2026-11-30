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

export function Login() {
  return (
    <Card className="w-full max-w-md mx-auto bg-gray-200 p-6 rounded-xl text-black">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-black">
          Login to your account
        </CardTitle>
        <CardDescription className="text-zinc-800">
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link" className="text-zinc-900 rounded-md  hover:text-gray-300 px-0">
            Sign Up
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form>
          <div className="flex flex-col gap-5">
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-zinc-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                className="bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password" className="text-zinc-700">
                  Password
                </Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-xs text-zinc-900 hover:text-white underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                required
                className="bg-zinc-950 border-zinc-800 text-white"
              />
            </div>
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex-col gap-2 bg-zinc-900/50 border-t border-zinc-800">
        <Button type="submit" className="w-full bg-white text-black hover:bg-zinc-200">
          Login
        </Button>
        <Button
          variant="outline"
          className="w-full bg-transparent border-zinc-700 text-zinc-200 hover:bg-zinc-800 hover:text-white"
        >
          Login with Google
        </Button>
      </CardFooter>
    </Card>
  )
}

export default Login