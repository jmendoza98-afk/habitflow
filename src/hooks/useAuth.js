import { useState } from 'react'

const USERS_KEY   = 'habitflow_users'
const SESSION_KEY = 'habitflow_session'

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function loadSession() {
  try {
    return localStorage.getItem(SESSION_KEY) || null
  } catch {
    return null
  }
}

function hasEmptyCredentials(username, password) {
  return !username.trim() || !password.trim()
}

export function useAuth() {
  const [currentUser, setCurrentUser] = useState(() => loadSession())
  const [error, setError] = useState('')

  function signup(username, password) {
    const users = loadUsers()
    if (hasEmptyCredentials(username, password)) {
      setError('Please enter a username and password.')
      return false
    }
    if (username.length < 3) {
      setError('Your username needs at least 3 characters.')
      return false
    }
    if (password.length < 6) {
      setError('Your password needs at least 6 characters.')
      return false
    }
    if (users[username]) {
      setError('That username is already in use. Try another one.')
      return false
    }
    users[username] = { username, password }
    saveUsers(users)
    localStorage.setItem(SESSION_KEY, username)
    setCurrentUser(username)
    setError('')
    return true
  }

  function login(username, password) {
    const users = loadUsers()
    if (hasEmptyCredentials(username, password)) {
      setError('Please enter a username and password.')
      return false
    }
    if (!users[username]) {
      setError('We couldn’t find an account with that username.')
      return false
    }
    if (users[username].password !== password) {
      setError('That password doesn’t look right. Please try again.')
      return false
    }
    localStorage.setItem(SESSION_KEY, username)
    setCurrentUser(username)
    setError('')
    return true
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setCurrentUser(null)
  }

  return { currentUser, error, setError, signup, login, logout }
}