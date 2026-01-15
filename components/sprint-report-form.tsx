"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import { CheckCircle2 } from "lucide-react"

export function SprintReportForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Sprint Report - Week 5</CardTitle>
        <CardDescription>Submit your progress, accomplishments, and proof of work</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Text Update */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Weekly Summary</label>
            <textarea
              placeholder="What did your team accomplish this week? Describe milestones achieved, challenges faced, and next steps."
              className="w-full px-4 py-3 border border-border rounded-lg text-sm bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              rows={5}
              defaultValue="This week, we completed the user authentication module and began beta testing with 5 early users. The feedback has been positive, focusing mainly on UX improvements. We plan to implement the suggested changes and onboard 20 more testers next week."
            />
          </div>

          {/* Code Repository */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Code Repository Link</label>
            <input
              type="url"
              placeholder="https://github.com/username/repo"
              className="w-full px-4 py-3 border border-border rounded-lg text-sm bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              defaultValue="https://github.com/ai-startup/app-repo"
            />
          </div>

          {/* File Uploads */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Proof of Work (Screenshots, Videos, Documents)
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-secondary transition-colors">
              <input type="file" multiple className="hidden" id="proof-upload" />
              <label htmlFor="proof-upload" className="cursor-pointer block">
                <p className="text-sm text-foreground font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG, MP4, PDF up to 10MB each</p>
              </label>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                  <p className="text-sm font-medium text-foreground">beta-testing-dashboard.png</p>
                  <p className="text-xs text-muted-foreground">2.4 MB</p>
                </div>
                <button type="button" className="text-xs text-destructive hover:underline">
                  Remove
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                  <p className="text-sm font-medium text-foreground">user-feedback-report.pdf</p>
                  <p className="text-xs text-muted-foreground">1.8 MB</p>
                </div>
                <button type="button" className="text-xs text-destructive hover:underline">
                  Remove
                </button>
              </div>
            </div>
          </div>

          {/* Tech Skills */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Skills Acquired/Improved This Week
            </label>
            <div className="space-y-2">
              {["React Advanced Patterns", "Database Optimization", "User Research Methods"].map((skill, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <input type="checkbox" defaultChecked={i === 0} className="w-4 h-4 rounded" />
                  <label className="text-sm text-foreground cursor-pointer flex-1">{skill}</label>
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="Add custom skill"
              className="w-full mt-2 px-4 py-2 border border-border rounded-lg text-sm bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Blockers */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Current Challenges or Blockers</label>
            <textarea
              placeholder="List any challenges, dependencies, or blockers encountered"
              className="w-full px-4 py-3 border border-border rounded-lg text-sm bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              rows={3}
              defaultValue="Database scaling needs review before handling larger user loads. Awaiting approval for cloud service upgrade."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground px-4 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Submit Sprint Report
          </button>

          {/* Success Message */}
          {submitted && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-900">Report submitted successfully!</p>
                <p className="text-xs text-green-700 mt-1">
                  Your progress has been recorded. Advisors will review within 24 hours.
                </p>
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
