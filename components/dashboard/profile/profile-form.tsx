"use client"

import { Camera } from "lucide-react"
import { useState } from "react"

import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type ProfileFormProps = {
  user: {
    fullName: string
    email: string
    createdAt: string
    updatedAt: string
  }
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

/** Profile fields for the signed-in user. Saving is not wired yet. */
export function ProfileForm({ user }: ProfileFormProps) {
  const [fullName, setFullName] = useState(user.fullName)

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="size-24!" size="lg">
            <AvatarFallback className="text-2xl">
              {getInitials(fullName || user.fullName)}
            </AvatarFallback>
            <AvatarBadge className="size-7! bg-background text-foreground ring-border">
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="size-7! rounded-full"
                aria-label="Change profile photo"
              >
                <Camera />
              </Button>
            </AvatarBadge>
          </Avatar>

          <div className="flex min-w-0 flex-col gap-1">
            <CardTitle className="truncate text-lg">
              {fullName || user.fullName}
            </CardTitle>
            <CardDescription className="truncate">{user.email}</CardDescription>
          </div>
        </CardHeader>
      </Card>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="fullName">Name</FieldLabel>
          <Input
            id="fullName"
            name="fullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            autoComplete="name"
          />
        </Field>

        <Field data-disabled>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            value={user.email}
            disabled
            readOnly
          />
          <FieldDescription>Email cannot be changed.</FieldDescription>
        </Field>

        <Field>
          <FieldLabel>Created at</FieldLabel>
          <p className="text-sm">{user.createdAt}</p>
        </Field>

        <Field>
          <FieldLabel>Updated at</FieldLabel>
          <p className="text-sm">{user.updatedAt}</p>
        </Field>
      </FieldGroup>
    </div>
  )
}
