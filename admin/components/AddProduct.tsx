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
import { Textarea } from "./ui/textarea"
import { Checkbox } from "./ui/checkbox"
import { ScrollArea } from "./ui/scroll-area"

const categories = [
  "T-shirts",
  "Shoes",
  "Accessories",
  "Bags",
  "Dresses",
  "Jackets",
  "Gloves",
] as const;

const colors = [
  "blue",
  "green",
  "red",
  "yellow",
  "purple",
  "orange",
  "pink",
  "brown",
  "gray",
  "black",
  "white",
] as const;

const sizes = [
  "xs",
  "s",
  "m",
  "l",
  "xl",
  "xxl",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
] as const;

const formSchema = z.object({
  name: z
    .string()
    .min(1, {message: "Product name is required!"}),
  shortDescription: z
    .string()
    .min(1, {message: "Short desctiption is required!"})
    .max(60),
  description: z
    .string()
    .min(1, {message: "Description is required!"}),
  price: z
    .number()
    .min(1, {message: "Price is required!"}),
  category: z
    .enum(categories),
  sizes: z
    .array(z.enum(sizes)),
  colors: z
    .array(z.enum(colors)),
  images: z
    .record(z.enum(colors), z.string()),
})

const AddProduct = () => {

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema as any),
  })

  return (
    <div>
      <SheetContent>
        <ScrollArea className="h-screen">
          <SheetHeader>
            <SheetTitle className="mb-4">Add Product</SheetTitle>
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
                              Name of the product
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
                      <Controller
                        name="shortDescription"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="shortDescription">
                              Short Description
                            </FieldLabel>
                            <Input
                              {...field}
                              id="shortDescription"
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
                      <Controller
                        name="description"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="description">
                              Description
                            </FieldLabel>
                            <Textarea
                              {...field}
                              id="description"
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
                      <Controller
                        name="price"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="price">
                              Price
                            </FieldLabel>
                            <Input
                              type="number"
                              {...field}
                              id="price"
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
                      <Controller
                        name="category"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="category">
                              Category
                            </FieldLabel>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                              </SelectTrigger>
                              <SelectContent>
                                {categories.map(cat => (
                                  <SelectItem key={cat} value={cat}>
                                    {cat}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                      <Controller
                        name="sizes"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="sizes">
                              Sizes
                            </FieldLabel>
                            <div className="grid grid-cols-3 gap-4 my-2">
                              {sizes.map(size => (
                                <div className="flex items-center gap-2" key={size}>
                                  <Checkbox id="size" checked={field.value?.includes(size)} onCheckedChange={(checked) => {
                                    const currentValues = field.value || []
                                    if(checked){
                                      field.onChange([...currentValues, size])
                                    }else{
                                      field.onChange(currentValues.filter(v => v !== size))
                                    }
                                  }} />
                                  <label htmlFor="size" className="text-xs">{size}</label>
                                </div>
                              ))}
                            </div>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                      <Controller
                        name="colors"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="colors">
                              Colors
                            </FieldLabel>
                            <div className="space-y-4">
                              <div className="grid grid-cols-3 gap-4 my-2">
                                {colors.map(color => (
                                  <div className="flex items-center gap-2" key={color}>
                                    <Checkbox id="color" checked={field.value?.includes(color)} onCheckedChange={(checked) => {
                                      const currentValues = field.value || []
                                      if(checked){
                                        field.onChange([...currentValues, color])
                                      }else{
                                        field.onChange(currentValues.filter(v => v !== color))
                                      }
                                    }} />
                                    <label htmlFor="color" className="text-xs flex items-centerr gap-2">
                                      <div className="size-2 rounded-full" style={{backgroundColor: color}} />
                                      {color}
                                    </label>
                                  </div>
                                ))}
                              </div>
                              {field.value && field.value.length > 0 && (
                                <div className="mt-8 space-y-4">
                                  <p className="text-sm font-medium">Upload images for selected colors:</p>
                                  {field.value.map(color => (
                                    <div className="flex items-center gap-2" key={color}>
                                      <div className="size-2 rounded-full" style={{backgroundColor: color}} />
                                      <span className="text-sm min-w-15">{color}</span>
                                      <Input type="file" accept="image/*" />
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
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
        </ScrollArea>
      </SheetContent>
    </div>
  )
}

export default AddProduct