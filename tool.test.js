import assert from 'node:assert/strict'
import test from 'node:test'
import { frameEdges, outputSize } from './tool.js'

test('preview framing starts outside the crop and disappears at zero width', () => {
  assert.deepEqual(frameEdges([10, 15, 50, 40], 0), [])
  assert.deepEqual(frameEdges([10, 15, 50, 40], 2),
    [[8, 13, 54, 2], [8, 55, 54, 2], [8, 15, 2, 40], [60, 15, 2, 40]])
})

test('display and export share dimensions including one-pixel minimums', () => {
  assert.deepEqual(outputSize(.4, .9, 0), [1, 1])
  assert.deepEqual(outputSize(450.4, 229.7, 7), [464, 244])
})
