import React from "react";

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <div>
        <h1>This is the layout for root</h1>
        {children}
    </div>
    
  )
}
