import React from 'react'
import StatCard from '../StatCard'

const Dashboard = () => {
  return (
   <div className="grid md:grid-cols-4 gap-4">
      <StatCard title="Total Sales" value="$12,430" />
      <StatCard title="Orders" value="320" />
      <StatCard title="Customers" value="1,240" />
      <StatCard title="Revenue" value="$8,200" />
    </div>
  )
}

export default Dashboard