import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })

  const validate = () => {
    const nextErrors = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    }

    if (!formData.firstName.trim()) nextErrors.firstName = 'First Name cannot be empty'
    if (!formData.lastName.trim()) nextErrors.lastName = 'Last Name cannot be empty'
    if (!formData.email.trim()) nextErrors.email = 'Email cannot be empty'
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) nextErrors.email = 'Looks like this is not an email'
    if (!formData.password.trim()) nextErrors.password = 'Password cannot be empty'

    setErrors(nextErrors)
    return !Object.values(nextErrors).some(Boolean)
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    validate()
  }

  return (
    <main className="full-container">
      <section className="text-card">
        <h1 className="title">Learn to code by watching others</h1>
        <p className="subtitle">
          See how experienced developers solve problems in real-time. Watching
          scripted tutorials is great, but understanding how developers think is
          invaluable.
        </p>
      </section>

      <section className="card-container-full">
        <div className="banner-container">
          <p>
            <strong>Try it free 7 days</strong> then $20/mo. thereafter
          </p>
        </div>

        <div className="card-content">
          <form className="form-card" onSubmit={handleSubmit}>
            <input
              type="text"
              value={formData.firstName}
              onChange={(event) => handleChange('firstName', event.target.value)}
              placeholder={errors.firstName || 'First Name'}
              className={errors.firstName ? 'input-error' : ''}
              aria-label="First Name"
            />
            <input
              type="text"
              value={formData.lastName}
              onChange={(event) => handleChange('lastName', event.target.value)}
              placeholder={errors.lastName || 'Last Name'}
              className={errors.lastName ? 'input-error' : ''}
              aria-label="Last Name"
            />
            <input
              type="email"
              value={formData.email}
              onChange={(event) => handleChange('email', event.target.value)}
              placeholder={errors.email || 'Email Address'}
              className={errors.email ? 'input-error' : ''}
              aria-label="Email Address"
            />
            <input
              type="password"
              value={formData.password}
              onChange={(event) => handleChange('password', event.target.value)}
              placeholder={errors.password || 'Password'}
              className={errors.password ? 'input-error' : ''}
              aria-label="Password"
            />
            <button type="submit">CLAIM YOUR FREE TRIAL</button>
          </form>

          <p className="terms-text">
            By clicking the button, you are agreeing to our{' '}
            <a href="/">Terms and Services</a>
          </p>
        </div>
      </section>
    </main>
  )
}

export default App
