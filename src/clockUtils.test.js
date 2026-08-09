import assert from 'node:assert/strict'
import test from 'node:test'
import { formatDate, formatTime, getTimeZoneLabel } from './clockUtils.js'

const instant = new Date('2024-01-15T12:30:45.000Z')

test('formats a deterministic 24-hour time', () => {
  assert.equal(formatTime(instant, 'UTC', true), '12:30:45')
})

test('formats a readable calendar date', () => {
  assert.equal(formatDate(instant, 'UTC'), 'Monday, January 15, 2024')
})

test('returns a human-readable timezone label', () => {
  assert.match(getTimeZoneLabel('Asia/Kolkata', instant), /^Asia\/Kolkata · /)
})
