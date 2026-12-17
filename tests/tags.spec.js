import { test } from '@playwright/test'

test('test1', { tag: '@sanity' }, async () => {
    console.log('test1: sanity check')
})

test('test2', { tag: '@reg' }, async () => {
    console.log('test2: regression check')
})

test('test3', { tag: '@sanity' }, async () => {
    console.log('test3: sanity check')
})

test('test4', { tag: '@reg' }, async () => {
    console.log('test4: regression check')
})

test('test5', { tag: ['@sanity', '@reg'] }, async () => {
    console.log('test5: sanity and regression check')
})
