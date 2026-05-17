"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import { Checkbox } from "./ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "./ui/field"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "./ui/popover"
import { ScrollArea } from "./ui/scroll-area"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { Calendar } from "./ui/calendar"

const TodoList = () => {

  const [date, setDate] = useState<Date | undefined>(new Date())
  const [open, setOpen] = useState(false)

  return (
    <div>
      <h1 className="text-lg font-medium mb-6">Todo List</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button className="w-full">
            <CalendarIcon />
            {date ? format(date, "PPP") : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-auto">
          {/* <PopoverHeader>
            <PopoverTitle>Title</PopoverTitle>
            <PopoverDescription>Description text here.</PopoverDescription>
          </PopoverHeader> */}
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
      {/* LIST */}
      <ScrollArea className="max-h-100 mt-4 overflow-y-auto">
        <div className="flex flex-col gap-4">
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel htmlFor="terms-checkbox-basic" className="text-sm text-muted-foreground">
                  Accept terms and conditions
                </FieldLabel>
              </Field>
            </FieldGroup>
          </Card>
        </div>
      </ScrollArea>
    </div>
  )
}

export default TodoList