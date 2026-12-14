"use client"
import { Button } from "@/components/ui/button";

import Image from "next/image";

import { useState } from "react";

function ImageTabs() {
      const[activeTab, setActiveTab]= useState("organize")
  return (
     <section className="border-t bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl ">

              {/* Tabs */}
              <div className="mb-8 flex gap-2 justify-center">
                <Button 
                onClick={()=> setActiveTab("hire")}
                className={`px-3 rounded-lg color-transition ${activeTab == "hire" ? "bg-primary text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                > استخدام شو </Button>
                <Button 
                onClick={()=> setActiveTab("manage")}
                className={`px-3 rounded-lg color-transition ${activeTab == "manage" ? "bg-primary text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                > اپلیکیشن را مدیریت کن </Button>
                <Button 
                onClick={()=> setActiveTab("organize")}
                className={`px-3 rounded-lg color-transition ${activeTab == "organize" ? "bg-primary text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                > صفحه بور را مرتب کن </Button>
              </div>
              {/* Image Container */}
              <div className="mx-auto max-w-5xl relative rounded-lg overflow-hidden border border-gray-200 shadow-xl">


                {activeTab == "organize" && (
                  <Image src={"/hero-images/hero1.png"}
                    alt="Hero Image"
                    width={1200}
                    height={800}
                  />
                )}

                {activeTab == "hire" &&( <Image src={"/hero-images/hero2.png"}
                  alt="Hero Image"
                  width={1200}
                  height={800}
                />)}
               {activeTab == "manage" && (
                <Image src={"/hero-images/hero3.png"}
                  alt="Hero Image"
                  width={1200}
                  height={800}
                />
               )}
              </div>
            </div>
            </div>

        </section>
  )
}

export default ImageTabs