"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { Student } from "@/types/student"
import { Edit, Trash2, User } from "lucide-react"

type StudentCardProps = {
  student: Student
  onEdit: (student: Student) => void
  onDelete: (id: string) => void
}

export function StudentCard({ student, onEdit, onDelete }: StudentCardProps) {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete this ${student.name}?`)) {
      onDelete(student._id)
    }
  }
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <Avatar className="w-12 h-12">
            <AvatarImage src={`data:image/png;base64,${student.picture}`} alt={student.name} />
            <AvatarFallback className="bg-primary/10 text-primary">
              {student.picture ? <User className="w-6 h-6" /> : getInitials(student.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">
              {student.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                Age {student.age}
              </Badge>
            </div>
          </div>
          <div>
            <Button variant="outline" size="sm"
              onClick={() => onEdit(student)} className="h-8 w-8 p-0">
              <Edit className="h-4 w-4" />
              <span className="sr-only">Edit {student.name}</span>
            </Button>
            <Button variant="outline"
              size="sm"
              onClick={handleDelete}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive bg-transparent">
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete {student.name}</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
