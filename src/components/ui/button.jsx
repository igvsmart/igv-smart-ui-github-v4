import React from 'react'
const base='inline-flex items-center justify-center font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none transition-colors'
const variants={ default:'bg-[#0071B8] text-white hover:opacity-90', outline:'border border-[#0071B8] text-[#0071B8] bg-white hover:bg-[#0071B8]/5', ghost:'bg-transparent text-[#0071B8]' }
const sizes={ sm:'h-8 px-3 rounded-full text-sm', md:'h-10 px-4 rounded-xl', icon:'h-9 w-9 rounded-full' }
export function Button({ variant='default', size='md', className='', children, ...props }){ const cls=`${base} ${variants[variant]||variants.default} ${sizes[size]||sizes.md} ${className}`; return <button className={cls} {...props}>{children}</button> }
