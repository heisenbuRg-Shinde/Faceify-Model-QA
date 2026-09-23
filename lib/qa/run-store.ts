import fs from "fs"
import path from "path"

import type { QaEvaluationResult } from "./types"

const dataDirectory = path.join(process.cwd(), "data")
const dataFile = path.join(dataDirectory, "qa-runs.json")

type StoredQaRun = {
  testRunId: string
  result: QaEvaluationResult
}

function ensureDataFile() {
  if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true })
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]", "utf8")
  }
}

function readRuns(): StoredQaRun[] {
  ensureDataFile()

  const contents = fs.readFileSync(dataFile, "utf8")

  return JSON.parse(contents) as StoredQaRun[]
}

function writeRuns(runs: StoredQaRun[]) {
  ensureDataFile()

  fs.writeFileSync(
    dataFile,
    JSON.stringify(runs, null, 2),
    "utf8",
  )
}

export function saveQaResult(
  testRunId: string,
  result: QaEvaluationResult,
) {
  const runs = readRuns()

  const existingIndex = runs.findIndex(
    (run) => run.testRunId === testRunId,
  )

  const entry = {
    testRunId,
    result,
  }

  if (existingIndex >= 0) {
    runs[existingIndex] = entry
  } else {
    runs.unshift(entry)
  }

  writeRuns(runs)
}

export function getQaResult(testRunId: string) {
  const runs = readRuns()

  return runs.find(
    (run) => run.testRunId === testRunId,
  )?.result
}

export function getAllQaResults() {
  return readRuns()
}