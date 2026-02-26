import React from 'react'

const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    // কন্টেইনার শুধু কন্টেন্টকে মাঝে রাখবে, ব্যাকগ্রাউন্ড কালার এখানে হবে না
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  )
}

export default Container