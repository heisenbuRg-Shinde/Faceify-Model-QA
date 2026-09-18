import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { FieldGroup, Field, FieldLabel, FieldDescription, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">Settings</h2>
        <p className="text-sm text-muted-foreground">Workspace preferences for the QA evaluation platform</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Workspace</CardTitle>
          <CardDescription>General workspace information</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="workspace-name">Workspace name</FieldLabel>
              <Input id="workspace-name" defaultValue="Facefiy QA" />
            </Field>
            <Field>
              <FieldLabel htmlFor="default-dataset">Default evaluation dataset</FieldLabel>
              <Select defaultValue="holdout-clinical-b">
                <SelectTrigger id="default-dataset">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="holdout-clinical-a">Holdout-Clinical-A</SelectItem>
                    <SelectItem value="holdout-clinical-b">Holdout-Clinical-B</SelectItem>
                    <SelectItem value="synthetic-diverse-a">Synthetic-Diverse-A</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldDescription>Used as the default dataset when starting a new test run.</FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quality Thresholds</CardTitle>
          <CardDescription>Default pass/warning thresholds applied to new KPIs</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="responsive">
              <FieldLabel htmlFor="quality-target">Quality target (%)</FieldLabel>
              <Input id="quality-target" type="number" defaultValue="92" className="max-w-32" />
            </Field>
            <FieldSeparator />
            <Field orientation="responsive">
              <FieldLabel htmlFor="latency-target">Latency target (ms)</FieldLabel>
              <Input id="latency-target" type="number" defaultValue="250" className="max-w-32" />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Alerts for test run outcomes and threshold breaches</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="notify-fail">Notify on failed test runs</FieldLabel>
              <Switch id="notify-fail" defaultChecked />
            </Field>
            <FieldSeparator />
            <Field orientation="horizontal">
              <FieldLabel htmlFor="notify-warning">Notify on KPI warnings</FieldLabel>
              <Switch id="notify-warning" defaultChecked />
            </Field>
            <FieldSeparator />
            <Field orientation="horizontal">
              <FieldLabel htmlFor="notify-weekly">Weekly summary digest</FieldLabel>
              <Switch id="notify-weekly" />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button>Save changes</Button>
      </div>
    </div>
  )
}
