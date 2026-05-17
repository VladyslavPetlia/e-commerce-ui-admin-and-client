"use client"

import z from "zod"
import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"

const formSchema = z.object({
  name: z
    .string()
    .min(1, {message: "Name is Required!"}),
})

const AddCategory = () => {

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema as any),
  })

  return (
    <div>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="mb-4">Add Category</SheetTitle>
          <SheetDescription asChild>
            <Card>
              <CardContent>
                <form className="space-y-8">
                  <FieldGroup>
                    <Controller
                      name="name"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="name">
                            Category Name
                          </FieldLabel>
                          <Input
                            {...field}
                            id="name"
                            aria-invalid={fieldState.invalid}
                            placeholder=""
                            autoComplete="off"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                  </FieldGroup>
                  <Button type="submit">Submit</Button>
                </form>
              </CardContent>
            </Card>
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </div>
  )
}

export default AddCategory