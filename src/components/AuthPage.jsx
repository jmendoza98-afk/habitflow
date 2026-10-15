import { useState } from 'react'
import styles from './AuthPage.module.css'

export function AuthPage({ onLogin, onSignup, error, setError }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (mode === 'login') {
      onLogin(username, password)
    } else {
      onSignup(username, password)
    }
  }

  function switchMode(m) {
    setMode(m)
    setUsername('')
    setPassword('')
    setError('')
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>

        <div className={styles.logo}>
          habit<span>flow</span>
        </div>
        <p className={styles.tagline}>A little progress, one day at a time.</p>

        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tab} ${mode === 'login' ? styles.active : ''}`}
            onClick={() => switchMode('login')}
          >
            Log In
          </button>
          <button
            type="button"
            className={`${styles.tab} ${mode === 'signup' ? styles.active : ''}`}
            onClick={() => switchMode('signup')}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="auth-username">Username</label>
            <input
              id="auth-username"
              className={styles.input}
              placeholder="Your username"
              value={username}
              onChange={e => { setUsername(e.target.value); setError('') }}
              autoComplete="username"
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              className={styles.input}
              type="password"
              placeholder="Your password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError('') }}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.submit}>
            {mode === 'login' ? 'Log in' : 'Create my account'}
          </button>
        </form>

        <p className={styles.switch}>
          {mode === 'login' ? 'New to habitflow? ' : 'Already with us? '}
          <button
            type="button"
            className={styles.switchBtn}
            onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
          >
            {mode === 'login' ? 'Create an account' : 'Log in'}
          </button>
        </p>

      </div>
    </div>
  )
}