import { Button } from "@/components/ui/button";
import {ArrowLeft} from "lucide-react"
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1"> {/* Hero section */}

        <section className='container mx-auto py-32 px-4'>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-black mb-6 text-2xl font-bold font-vazir"> یک سایت برای پیدا کردن شغل بهتر  </h1>
            <p className="text-muted-foreground mb-10 text-xl font-ario-2"> راه حل پیدا کردن یک شغل ساده با انجام فقط یک پروژه از این کار دست نکش </p>
            <div className="flex flex-col items-center gap-4">
              <Link href="/sign-up">
              <Button size="lg" className="h-12 px-6 font-ario-3 ">
                 شروع رایگان ماجراجویی 
                 <ArrowLeft className="ml-2 h-4 w-4" />
              </Button>
              </Link>

              <p className="text-sm text-muted-foreground">
                همیشه و برای همه رایگان بدون محدودیت
              </p>
            </div>
          </div>

        </section>


      </main>
    </div>
  );
}
