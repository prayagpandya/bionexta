import React, { useState } from 'react';
import { Action } from './Action';
import { Field, FormStatus, SelectField } from './FormFields';

type Errors = Record<string, string>;

const initial = {
  farmerName: '',
  village: '',
  district: '',
  mobile: '',
  landArea: '',
  currentCrop: '',
  waterAvailability: '',
  interestedCrop: ''
};

const waterOptions = [
'Canal irrigation',
'Borewell',
'Open well',
'Drip / sprinkler',
'Rain-fed only',
'Limited / seasonal'];


export function FarmerForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const set = (key: keyof typeof initial) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (values.farmerName.trim().length < 2)
    next.farmerName = 'Please enter the farmer name.';
    if (values.village.trim().length < 2) next.village = 'Please enter your village.';
    if (values.district.trim().length < 2)
    next.district = 'Please enter your district.';
    if (!/^[0-9+\s-]{10,15}$/.test(values.mobile.trim()))
    next.mobile = 'Please enter a valid mobile number.';
    if (values.landArea.trim().length < 1)
    next.landArea = 'Please enter your land area.';
    if (!values.waterAvailability)
    next.waterAvailability = 'Please select your water availability.';

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus('error');
      return;
    }
    // FRONTEND DEMO ONLY — no backend is configured for this prototype.
    setStatus('success');
    setValues(initial);
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-forest-900/12 bg-ivory p-6 sm:p-9">
      
      <h2 className="font-display text-[22px] font-extrabold leading-snug text-forest-900 sm:text-[26px]">
        Are You a Farmer Looking for a Structured Market Opportunity?
      </h2>
      <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-graphite">
        Share your farm details and our agronomy team can discuss suitable crop
        options and production planning with you.
      </p>

      {status !== 'idle' ?
      <div className="mt-7">
          <FormStatus
          state={status}
          successTitle="Farm details captured"
          successText="This prototype does not transmit data. Connect a backend endpoint to start onboarding farm partners." />
        
        </div> :
      null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field
          id="farmerName"
          label="Farmer Name"
          value={values.farmerName}
          onChange={set('farmerName')}
          required
          error={errors.farmerName} />
        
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
          id="village"
          label="Village"
          value={values.village}
          onChange={set('village')}
          required
          error={errors.village} />
        
        <Field
          id="district"
          label="District"
          value={values.district}
          onChange={set('district')}
          required
          error={errors.district} />
        
        <Field
          id="landArea"
          label="Land Area"
          value={values.landArea}
          onChange={set('landArea')}
          required
          error={errors.landArea}
          hint="In acres or hectares" />
        
        <Field
          id="currentCrop"
          label="Current Crop"
          value={values.currentCrop}
          onChange={set('currentCrop')}
          placeholder="Crop grown this season" />
        
        <SelectField
          id="waterAvailability"
          label="Water Availability"
          value={values.waterAvailability}
          onChange={set('waterAvailability')}
          options={waterOptions}
          required
          error={errors.waterAvailability} />
        
        <Field
          id="interestedCrop"
          label="Interested Crop"
          value={values.interestedCrop}
          onChange={set('interestedCrop')}
          placeholder="Crop you would like to explore" />
        
      </div>

      <div className="mt-8">
        <Action type="submit" size="lg">
          Become a Farm Partner
        </Action>
      </div>
    </form>);

}