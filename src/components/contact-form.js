import React from 'react'
import { useForm } from 'react-hook-form'

import * as styles from './contact-form.module.css'

// The "FormUrl" printed when contact-form/template.yml is deployed.
// While it is empty, the form opens the visitor's own email app instead.
const FORM_URL = ''
const EMAIL = 'info@perfemije.org'

const openEmailApp = ({ name, message }) => {
  const subject = encodeURIComponent(`Mesazh nga ${name}`)
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`
}

const sendMessage = async (values) => {
  const response = await fetch(FORM_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`Contact form: ${response.status}`)
}

const Field = ({ as: Input = 'input', label, error, registration, ...props }) => {
  const { name } = registration
  return (
    <div className={styles.field}>
      <label htmlFor={`kontakt-${name}`}>{label}</label>
      <Input
        id={`kontakt-${name}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `kontakt-${name}-error` : undefined}
        {...registration}
        {...props}
      />
      {error && (
        <p className={styles.error} id={`kontakt-${name}-error`}>
          {error.message}
        </p>
      )}
    </div>
  )
}

const ContactForm = () => {
  const [status, setStatus] = React.useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (values) => {
    setStatus('')
    if (!FORM_URL) {
      openEmailApp(values)
      return
    }
    try {
      await sendMessage(values)
      reset()
      setStatus('sent')
    } catch (error) {
      setStatus('failed')
    }
  }

  const required = (message) => (value) => value.trim() !== '' || message

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field
        label="Emri"
        autoComplete="name"
        maxLength={100}
        error={errors.name}
        registration={register('name', {
          validate: required('Ju lutemi shkruani emrin.'),
        })}
      />
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        maxLength={200}
        error={errors.email}
        registration={register('email', {
          required: 'Ju lutemi shkruani email-in.',
          pattern: {
            value: /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/,
            message: 'Ky email nuk duket i saktë.',
          },
        })}
      />
      <Field
        as="textarea"
        label="Mesazhi"
        rows={6}
        maxLength={5000}
        error={errors.message}
        registration={register('message', {
          validate: required('Ju lutemi shkruani mesazhin.'),
        })}
      />
      {/* Hidden from people; only spam robots fill it in */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="kontakt-website">Website</label>
        <input
          id="kontakt-website"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>
      <p className={styles.note}>
        Je fëmijë? Kërkoji një prindi të të ndihmojë.
      </p>
      <button className={styles.button} type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Duke dërguar…' : 'Dërgo'}
      </button>
      <div role="status">
        {status === 'sent' && (
          <p className={styles.sent}>Faleminderit! Mesazhi u dërgua.</p>
        )}
        {status === 'failed' && (
          <p className={styles.error}>
            Mesazhi nuk u dërgua. Provoni përsëri ose na shkruani në{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  )
}

export default ContactForm
