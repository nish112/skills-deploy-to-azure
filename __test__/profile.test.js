/** @jest-environment jsdom */

const fs = require('fs')
const path = require('path')

describe('Staff profile', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8')
  })

  it('provides an accessible people icon and native disclosure control', () => {
    const profile = document.querySelector('.site-header .staff-profile')
    const summary = profile.querySelector('summary')

    expect(profile.tagName).toBe('DETAILS')
    expect(profile.open).toBe(false)
    expect(summary.getAttribute('aria-label')).toBe('View employee profile')
    expect(summary.querySelector('svg').getAttribute('aria-hidden')).toBe('true')

    summary.click()
    expect(profile.open).toBe(true)
    summary.click()
    expect(profile.open).toBe(false)
  })

  it('shows clearly labeled mock employee details', () => {
    const menu = document.querySelector('.profile-menu')

    expect(menu.textContent).toContain('Mock employee data')
    expect(Array.from(menu.querySelectorAll('dt'), el => el.textContent)).toEqual([
      'First Name', 'Last Name', 'Email', 'Employee category'
    ])
    expect(Array.from(menu.querySelectorAll('dd'), el => el.textContent)).toEqual([
      'Alex', 'Morgan', 'alex.morgan@example.com', 'Teaching staff'
    ])
    expect(menu.querySelector('a').getAttribute('href')).toBe('mailto:alex.morgan@example.com')
    expect(document.getElementById(menu.getAttribute('aria-labelledby')).textContent).toBe('Employee profile')
  })

  it('preserves the game board and scoreboard', () => {
    expect(document.querySelectorAll('#tictactoe td')).toHaveLength(9)
    expect(document.getElementById('p1Score').textContent).toBe('0')
    expect(document.getElementById('p2Score').textContent).toBe('0')
  })
})
