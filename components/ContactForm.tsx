'use client';

import { FormEvent, useState } from 'react';

type FormState = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm() {
  const [state, setState] = useState<FormState>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    setMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(Object.fromEntries(formData.entries())),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send message.');
      }

      setState('sent');
      setMessage(data.message);
      form.reset();
    } catch (error) {
      setState('error');
      setMessage(error instanceof Error ? error.message : 'Unable to send message.');
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" type="text" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
      </div>
      <label>
        <span>Company</span>
        <input name="company" type="text" placeholder="Company or brand name" />
      </label>
      <label>
        <span>Project type</span>
        <select name="projectType" defaultValue="AI automation">
          <option>AI automation</option>
          <option>AI workflow assistant</option>
          <option>App development</option>
          <option>Web development</option>
          <option>Digital marketing</option>
          <option>Cloud management</option>
          <option>Custom software development</option>
        </select>
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows={6} placeholder="Tell us about the goal, current tools, workflow, timeline, and what should be automated or built." required />
      </label>
      <button className="btn btn--primary" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending...' : 'Send project request'}
      </button>
      {message ? <p className={`form-status form-status--${state}`}>{message}</p> : null}
    </form>
  );
}
