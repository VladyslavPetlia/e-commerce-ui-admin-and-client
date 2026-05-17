"use client"

import z from "zod"
import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Button } from "./ui/button"

const formSchema = z.object({
  amount: z
    .number()
    .min(1, {message: "Amount must be at least 1!"}),
  userId: z
    .string()
    .min(1, {message: "User Id is required!"}),
  status: z
    .enum(["pending", "processing", "success", "failed"]),
})

const AddOrder = () => {

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema as any),
  })

  return (
    <div>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="mb-4">Add Order</SheetTitle>
          <SheetDescription asChild>
            <Card>
              <CardContent>
                <form className="space-y-8">
                  <FieldGroup>
                    <Controller
                      name="amount"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="amount">
                            Amount
                          </FieldLabel>
                          <Input
                            {...field}
                            id="amount"
                            aria-invalid={fieldState.invalid}
                            placeholder="1"
                            autoComplete="off"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                    <Controller
                      name="userId"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="userId">
                            User Id
                          </FieldLabel>
                          <Input
                            {...field}
                            id="userId"
                            aria-invalid={fieldState.invalid}
                            placeholder="1"
                            autoComplete="off"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                    <Controller
                      name="status"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="status">
                            Status
                          </FieldLabel>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="processing">Processing</SelectItem>
                              <SelectItem value="success">Success</SelectItem>
                              <SelectItem value="failed">Failed</SelectItem>
                            </SelectContent>
                          </Select>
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

export default AddOrder