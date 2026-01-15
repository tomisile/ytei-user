"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function TrendChart() {
  const data = [
    { week: "W1", skills: 20, progress: 10, focus: 15 },
    { week: "W2", skills: 35, progress: 25, focus: 30 },
    { week: "W3", skills: 48, progress: 40, focus: 45 },
    { week: "W4", skills: 60, progress: 55, focus: 58 },
    { week: "W5", skills: 72, progress: 68, focus: 70 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Progress Trend</CardTitle>
        <CardDescription>Development & learning advancement</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full h-48 flex items-end justify-between gap-2 px-2">
          {data.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex gap-0.5 items-end justify-center" style={{ height: "120px" }}>
                <div className="w-1 rounded-t bg-primary/70 transition-all" style={{ height: `${d.skills}%` }} />
                <div className="w-1 rounded-t bg-primary transition-all" style={{ height: `${d.progress}%` }} />
                <div className="w-1 rounded-t bg-primary/50 transition-all" style={{ height: `${d.focus}%` }} />
              </div>
              <span className="text-xs font-medium text-muted-foreground">{d.week}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary/70" />
            <span className="text-muted-foreground">Skills</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary/50" />
            <span className="text-muted-foreground">Focus</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
