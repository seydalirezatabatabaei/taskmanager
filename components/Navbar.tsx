"use client"

import { Briefcase, } from 'lucide-react'
import Link from 'next/link'
import { Button } from './ui/button'
import { getSession, signOut } from '@/lib/auth/auth'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import { SignOutButton } from './signOutButton';
import { useSession } from '@/lib/auth/auth-client'

 function Navbar() {
    const {data: session} = useSession()
    return (
        <nav className='border-b-2 border-gray-200'>
            <div className='mx-auto flex h-16 px-4 items-center justify-between'>
                <Link href="/" className='flex items-center gap-2 text-primary'>
                    <Briefcase />
                    <p>  مدیریت کارها</p>
                </Link>

                {session?.user

                    ?

                    <><Link href="/dashboard">
                        <Button variant='ghost'
                            className=" bg-gray-300 border border-gray-100 hover:bg-primary hover:text-white"
                        >
                            داشبورد مدیریت
                        </Button>
                    </Link>
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                {/* <Button variant='ghost'> */}
                                    <Avatar>
                                        <AvatarFallback className='bg-primary text-white'>
                                            {session.user.name[0]}
                                        </AvatarFallback>
                                    </Avatar>
                                {/* </Button> */}
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuGroup>

                                <DropdownMenuLabel>
                                    <div>
                                        <p>{session.user.name}</p>
                                        <p>{session.user.email}</p>
                                    </div>
                                </DropdownMenuLabel>
                                <SignOutButton />
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </>

                    :
                    <div>
                        <Link href='/sign-in'><Button className="bg-primary hover:bg-primary/90 px-6"> ورود </Button> </Link>
                        <Link href='/sign-up'><Button className="text-gray-700 hover:text-black px-2" variant="ghost"> ثبت نام </Button> </Link>
                    </div>}
            </div>
        </nav>
    )
}

export default Navbar