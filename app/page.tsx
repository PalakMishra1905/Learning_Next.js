"use client"
import Image from "next/image";
import Card from "@/components/Card";
import { someAction } from "@/app/actions/something";

export default function Home() {
  return (
    <>
      <h1>
        Hello World!
      </h1>

      <Card title="Card 1" description="This is the first card"/>
      <Card title="Card 2" description="This is the second card"/>

      <button className="bg-blue-500 text-white px-4 py-2 rounded 
      hover:bg-blue-600 transition-colors cursor-pointer"
      onClick={()=>{someAction()}}>Click me</button>
    </>
    
  );
}
