"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUp } from "@/lib/auth/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignUp() {

    const router = useRouter()


    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const[name, setName] = useState("");

    const[error , setError] = useState("")
    const[loading , setLoading] = useState(false)

    async function handleSubmit(e: React.FormEvent){
        e.preventDefault()

        setError("")
        setLoading(true)

        try{
        const result = await signUp.email({email, password, name})
        if(result.error){
            setError(result.error.message ?? "failed to sign up")
        }else{
            router.push("./dashboard")
        }

        }catch(err){
            setError("An unexpected Error Occurred")
        }finally{
            setLoading(false)
        }

    }

    return (
        <div className=" flex justify-center items-center min-h-[calc(100vh-4rem)] px-2">


            <Card className="w-full max-w-md border-gray-200 shadow-lg">
                <CardHeader className="space-y-1">
                    <CardTitle>
                        ثبت نام
                    </CardTitle>

                    <CardDescription className="text-gray-500">
                        با ثبت نام در سایت شغل رویایی خود را پیدا کنید و به راحتی با کارفرمایان ارتباط برقرار کنید
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">نام کاربری</Label>
                            <Input type="text" placeholder="علی دهمردی " id="name" required value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">ایمیل</Label>
                            <Input type="email" placeholder="ali@example.com" id="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">رمز عبور</Label>
                            <Input type="password" placeholder="رمز عبور" id="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-2">

                        <Button disabled={loading} type="submit" className="w-full bg-primary hover:bg-primary/90">
                           {loading ? "در حال ثبت نام..." : "ثبت نام"}
                        </Button>
                        <p className="text-sm text-muted-foreground">
                            حساب کاربری قبلا ساخته اید؟
                            <Link href="/sign-in" className="text-primary hover:underline">
                                ورود
                            </Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>


        </div>
    )
}