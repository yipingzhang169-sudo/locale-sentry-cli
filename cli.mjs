#!/usr/bin/env node
import {readFileSync} from 'node:fs'
import {check} from './check.mjs'

const args = process.argv.slice(2)
const usage = 'Usage: locale-sentry [--json] SOURCE.json TARGET.json [...]'
if (args.includes('--help')) {
  console.log(usage)
  process.exit(0)
}
const json = args[0] === '--json'
if (json) args.shift()
if (args.length < 2) {
  console.error(usage)
  process.exit(2)
}
function load(file) {
  const value = JSON.parse(readFileSync(file, 'utf8'))
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Expected a JSON object')
  return value
}
const issues = []
let source
for (const file of args) {
  try {
    const data = load(file)
    if (!source) source = data
    else for (const issue of check(source, data)) issues.push({file, ...issue})
  } catch (error) {
    issues.push({file, code: 'input', message: error.message})
    process.exitCode = 2
    if (!source) break
  }
}
if (json) console.log(JSON.stringify(issues, null, 2))
else {
  for (const {file, path, code, ...detail} of issues)
    console.log(JSON.stringify(file), JSON.stringify(path ?? ''), code, JSON.stringify(detail))
  console.log(issues.length, 'issue(s)')
}
if (issues.length) process.exitCode ||= 1
