
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { runEvaluation } from "@/app/actions/qa-actions"
import { models } from "@/lib/mock-data"
import { datasets } from "@/lib/dataset-registry"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function NewTestRunDialog() {
  const router = useRouter()

  const [modelId, setModelId] = useState("")
  const [datasetId, setDatasetId] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [error, setError] = useState("")

  async function handleRun() {
    if (!modelId || !datasetId) return

    setIsRunning(true)
    setError("")

    try {
      const { testRunId } = await runEvaluation(modelId, datasetId)
      router.push(`/test-runs/${testRunId}`)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to run simulated evaluation.",
      )
      setIsRunning(false)
    }
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button>New Test Run</Button>} />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Test Run</DialogTitle>
          <DialogDescription>
            Configure a simulated QA evaluation using the prototype registry.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border border-warning/30 bg-warning/5 p-3">
          <p className="text-sm font-medium text-warning">
            Simulation mode
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            This workflow currently uses mock inference data. No actual model
            is loaded or evaluated.
          </p>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium">Model</label>

            <Select
              value={modelId}
              onValueChange={(value) => setModelId(value ?? "")}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a model" />
              </SelectTrigger>

              <SelectContent>
                {models.map((model) => (
                  <SelectItem key={model.id} value={model.id}>
                    {model.name} {model.version}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Dataset</label>

            <Select
              value={datasetId}
              onValueChange={(value) => setDatasetId(value ?? "")}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a dataset" />
              </SelectTrigger>

              <SelectContent>
                {datasets.map((dataset) => (
                  <SelectItem key={dataset.id} value={dataset.id}>
                    {dataset.name} · {dataset.sampleCount?.toLocaleString()} samples
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
        </div>

        <DialogFooter>
          <Button
            disabled={!modelId || !datasetId || isRunning}
            onClick={handleRun}
          >
            {isRunning ? "Running simulation..." : "Run Simulation"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
