import React, { useState } from 'react';
import { Action } from './Action';
import {
  CheckboxGroup,
  Field,
  FormStatus,
  TextAreaField } from
'./FormFields';
import { interestOptions } from '../data/siteData';

type Errors = Record<string, string>;

const initial = {
  name: '',
  organisation: '',
  mobile: '',
  email: '',
  location: '',
  message: ''
};

export function ContactForm() {
  const [values, setValues] = useState(initial);
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const set = (key: keyof typeof initial) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const toggleInterest = (option: string) => {
    setInterests((prev) =>
    prev.includes(option) ?
    prev.filter((item) => item !== option) :
    [...prev, option]
    );
    setErrors((prev) => ({ ...prev, interests: '' }));
  };

  const validate = () => {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[0-9+\s-]{10,15}$/.test(values.mobile.trim()))
    next.mobile = 'Please enter a valid mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    next.email = 'Please enter a valid email address.';
    if (values.location.trim().length < 2)
    next.location = 'Please enter your city, district or country.';
    if (interests.length === 0)
    next.interests = 'Select at least one area of interest.';
    if (values.message.trim().length < 10)
    next.message = 'Please tell us a little more (at least 10 characters).';
    return next;
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus('error');
      return;
    }
    // FRONTEND DEMO ONLY — no backend is configured for this prototype.
    // Connect this handler to a verified enquiry endpoint before production.
    setStatus('success');
    setValues(initial);
    setInterests([]);
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-forest-900/12 bg-offwhite p-6 sm:p-9">
      
      <h2 className="font-display text-[22px] font-extrabold text-forest-900 sm:text-[26px]">
        Send an Enquiry
      </h2>
      <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-graphite">
        Tell us who you are and what you are exploring. This prototype form runs
        entirely in the browser — no enquiry data is transmitted or stored.
      </p>

      {status !== 'idle' ?
      <div className="mt-7">
          <FormStatus
          state={status}
          successTitle="Thank you — your enquiry is ready to send"
          successText="This is a frontend demo, so nothing was submitted. Connect a backend endpoint to start receiving enquiries." />
        
        </div> :
      null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          value={values.name}
          onChange={set('name')}
          required
          error={errors.name}
          placeholder="Full name" />
        
        <Field
          id="organisation"
          label="Organisation"
          value={values.organisation}
          onChange={set('organisation')}
          placeholder="Company, farm, institution" />
        
        <Field
          id="mobile"
          label="Mobile"
          type="tel"
          inputMode="tel"
          value={values.mobile}
          onChange={set('mobile')}
          required
          error={errors.mobile}
          placeholder="+91 00000 00000" />
        
        <Field
          id="email"
          label="Email"
          type="email"
          inputMode="email"
          value={values.email}
          onChange={set('email')}
          required
          error={errors.email}
          placeholder="you@example.com" />
        
        <Field
          id="location"
          label="Location"
          value={values.location}
          onChange={set('location')}
          required
          error={errors.location}
          placeholder="City / District / Country"
          className="sm:col-span-2" />
        
      </div>

      <div className="mt-8">
        <CheckboxGroup
          legend="Interest"
          options={interestOptions}
          selected={interests}
          onToggle={toggleInterest}
          error={errors.interests} />
        
      </div>

      <div className="mt-8">
        <TextAreaField
          id="message"
          label="Message"
          value={values.message}
          onChange={set('message')}
          required
          error={errors.message}
          placeholder="Share your crop, product, research area or partnership idea." />
        
      </div>

      <div className="mt-8">
        <Action type="submit" size="lg">
          Submit Enquiry
        </Action>
      </div>
    </form>);

}