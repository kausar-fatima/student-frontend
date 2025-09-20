"use client"

import React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStudentForm } from "@/hooks/use-student-form"
import { Upload, UserPlus, Edit } from "lucide-react"

interface StudentFormProps {
  onSubmit: (formData: FormData, editingId: string | null) => Promise<void>
  onCancel?: () => void
  editingStudent?: { _id: string; name: string; age: number } | null
}

export function StudentForm({ onSubmit, onCancel, editingStudent }: StudentFormProps) {
  const { form, editingId, handleInputChange, resetForm, setEditMode, createFormData, isEditing } = useStudentForm()

  // Set edit mode when editingStudent prop changes
  React.useEffect(() => {
    if (editingStudent) {
      setEditMode(editingStudent)
    } else {
      resetForm()
    }
  }, [editingStudent])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.name.trim() || !form.age.trim()) {
      return
    }

    const formData = createFormData()
    await onSubmit(formData, editingId)
    resetForm()
  }

  const handleCancel = () => {
    resetForm()
    onCancel?.()
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Edit className="h-5 w-5" />
              Edit Student
            </>
          ) : (
            <>
              <UserPlus className="h-5 w-5" />
              Add New Student
            </>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Enter student name"
              value={form.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              name="age"
              type="number"
              placeholder="Enter student age"
              value={form.age}
              onChange={handleInputChange}
              min="1"
              max="100"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="picture">Picture</Label>
            <div className="flex items-center gap-2">
              <Input
                id="picture"
                name="picture"
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                className="file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:bg-muted file:text-muted-foreground hover:file:bg-muted/80"
              />
              <Upload className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">
              {isEditing ? "Update Student" : "Add Student"}
            </Button>
            {isEditing && (
              <Button type="button" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
