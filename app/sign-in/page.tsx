"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "@/lib/auth/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn() {
     const router = useRouter()
    
    
        const[email, setEmail] = useState("");
        const[password, setPassword] = useState("");
        
    
        const[error , setError] = useState("")
        const[loading , setLoading] = useState(false)
    
        async function handleSubmit(e: React.FormEvent){
            e.preventDefault()
    
            setError("")
            setLoading(true)
    
            try{
            const result = await signIn.email({email, password})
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
        <div className=" flex justify-center items-center min-h-[calc(100vh-4rem)] ">


            <Card className="w-full max-w-md border-gray-200 shadow-lg">
                <CardHeader className="space-y-1">
                    <CardTitle>
                        ورود
                    </CardTitle>

                    <CardDescription className="text-gray-500">
                        وارد سایت شوید تا از خدمات آن استفاده کنید
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                     {error && <p className="text-red-500 text-sm">{error}</p>}
                    <CardContent className="space-y-4">
                        
                        <div className="space-y-2">
                            <Label htmlFor="email">ایمیل</Label>
                            <Input type="email" placeholder="ali@example.com" id="email" required value={email} onChange={(e)=>setEmail(e.target.value)}/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">رمز عبور</Label>
                            <Input type="password" placeholder="رمز عبور" id="password" required value={password} onChange={(e)=>setPassword(e.target.value)} />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-2">

                        <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>{loading ? " درحال ورود....." : "ورود"}</Button>
                        <p className="text-sm text-muted-foreground">
                            حساب کاربری قبلا ساخته اید؟
                            <Link href="/sign-up" className="text-primary hover:underline">
                                ثبت نام
                            </Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>


        </div>
    )
}