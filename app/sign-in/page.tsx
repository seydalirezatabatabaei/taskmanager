import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function SignIn() {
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

                <form className="space-y-4">
                    <CardContent className="space-y-4">
                        
                        <div className="space-y-2">
                            <Label htmlFor="email">ایمیل</Label>
                            <Input type="email" placeholder="ali@example.com" id="email" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">رمز عبور</Label>
                            <Input type="password" placeholder="رمز عبور" id="password" required />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-2">

                        <Button type="submit" className="w-full bg-primary hover:bg-primary/90">ورود</Button>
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