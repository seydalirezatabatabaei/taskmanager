import { Briefcase } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'

function Navbar() {
    return (
        <nav className='border-b-2 border-gray-200'>
            <div className='mx-auto flex h-16 px-4 items-center justify-between'>
                <Link href="/" className='flex items-center gap-2 text-primary'>
                    <Briefcase />
                    <p>  مدیریت کارها</p>
                </Link>

                <div>
                    <Link href='/sign-in'><Button className="bg-primary hover:bg-primary/90 px-6"> ورود </Button> </Link>
                    <Link href='/sign-up'><Button className="text-gray-700 hover:text-black px-2" variant="ghost"> ثبت نام </Button> </Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar