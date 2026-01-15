"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const updates = [
  { date: "Today", title: "MVP Testing Phase Started", description: "You have moved to Beta Testing stage" },
  {
    date: "2 days ago",
    title: "Mentor Meeting Scheduled",
    description: "Quarterly review with tech mentor scheduled for Jan 20",
  },
  {
    date: "5 days ago",
    title: "Sprint Report Submitted",
    description: "Week 3 report approved. Funds milestone: 85% complete",
  },
  {
    date: "1 week ago",
    title: "Resource Access Granted",
    description: "You now have access to advanced analytics tools",
  },
]

export function RecentUpdates() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Updates</CardTitle>
        <CardDescription>Your latest program activity</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {updates.map((update, i) => (
            <div key={i} className={`pb-4 ${i !== updates.length - 1 ? "border-b border-border" : ""}`}>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{update.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{update.description}</p>
                  <p className="text-xs text-muted-foreground mt-2">{update.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
