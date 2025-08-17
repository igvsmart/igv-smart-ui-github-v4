import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, Thermometer, Tv, Fan, Power, Music, BookOpen, ChevronRight } from 'lucide-react'
const IGV_BLUE='#0071B8', HOUSING_BLUE='#6DC7E1'; const BLUE_GRAD=`linear-gradient(135deg, ${IGV_BLUE}, ${HOUSING_BLUE})`;
function SectionButton({ name, Icon, onOpen }){
  return (<motion.button whileTap={{scale:.98}} onClick={onOpen} className="h-[120px] rounded-3xl text-left p-3 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow w-full">
    <div className="flex items-center justify-between h-full"><div className="flex items-center gap-3">
      <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white" style={{backgroundImage:BLUE_GRAD}}><Icon className="w-7 h-7"/></div>
      <div><div className="text-lg font-semibold" style={{color:IGV_BLUE}}>{name}</div><div className="text-sm text-gray-500">Tap to open</div></div></div><ChevronRight className="w-5 h-5 text-gray-400"/></div>
  </motion.button>)}
export default function SmartHomeDashboard(){
  const sections=[{name:'Living Room',icon:Lightbulb},{name:'Kitchen',icon:Tv},{name:'Master Bedroom',icon:Thermometer},{name:'Ensuite',icon:Fan},{name:'Guest Bedroom',icon:Power},{name:'Bathroom',icon:Lightbulb},{name:'Study',icon:BookOpen},];
  return (<div className="h-[100dvh] bg-white px-4 pt-4 flex flex-col items-center overflow-hidden">
    <Card className="w-full max-w-md rounded-3xl border-0 shadow-sm mb-2"><CardContent className="p-5 flex items-center justify-center"><h1 className="text-3xl font-extrabold" style={{color:IGV_BLUE}}>IGV Smart</h1></CardContent></Card>
    <div className="w-full max-w-md flex-1 grid grid-cols-2 gap-2">{sections.map(s=><SectionButton key={s.name} name={s.name} Icon={s.icon} onOpen={()=>{}} />)}</div>
    <div className="mb-2 w-full max-w-md"><div className="rounded-full shadow-lg px-6 py-3 flex items-center justify-between w-full" style={{ backgroundImage: BLUE_GRAD }}>
      <Button size="sm" variant="ghost" className="rounded-full text-white hover:text-white hover:bg-white/20">Home</Button>
      <Button size="sm" variant="ghost" className="rounded-full text-white hover:text-white hover:bg-white/20">Insights</Button>
      <Button size="sm" variant="ghost" className="rounded-full text-white hover:text-white hover:bg-white/20">Routines</Button>
      <Button size="sm" variant="ghost" className="rounded-full text-white hover:text-white hover:bg-white/20">Security</Button>
    </div></div></div>)}
