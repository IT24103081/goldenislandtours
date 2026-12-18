import { useEffect, useRef, useState } from 'react';
import Web3Form, { SubmitButton } from './Web3Form.jsx';

const localToday = () => {
  const today = new Date();
  return new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
};

const clearCustomValidity = (event) => event.currentTarget.setCustomValidity('');

// Inquiry checks run before the Web3Forms submit (same order and messages as the original script).
const validateInquiry = (form, setFormStatus) => {
  const travelDateInput = form.querySelector('#inquiryTravelDate');
  const tourPackageSelect = form.querySelector('#inquiryTourPackage');
  const adultsInput = form.querySelector('#inquiryAdults');
  const childrenInput = form.querySelector('#inquiryChildren');

  if (travelDateInput) {
    const today = localToday();

    if (!travelDateInput.min || travelDateInput.min < today) {
      travelDateInput.min = today;
    }

    if (travelDateInput.value && travelDateInput.value < today) {
      setFormStatus(false, 'Travel date cannot be in the past. Please select today or a future date.');
      travelDateInput.setCustomValidity('Please choose today or a future date.');
      travelDateInput.reportValidity();
      return false;
    }

    travelDateInput.setCustomValidity('');
  }

  const parseTravelerCount = (value) => {
    if (!value) {
      return 0;
    }

    return Number.parseInt(value, 10) || 0;
  };

  const adultsCount = parseTravelerCount(adultsInput ? adultsInput.value : '');
  const childrenCount = parseTravelerCount(childrenInput ? childrenInput.value : '');

  if (adultsInput) {
    adultsInput.setCustomValidity('');
  }

  if (childrenInput) {
    childrenInput.setCustomValidity('');
  }

  if (adultsCount + childrenCount < 1) {
    setFormStatus(false, 'Please select at least one traveler (adult or child).');
    if (adultsInput) {
      adultsInput.setCustomValidity('Enter at least one traveler (adult or child).');
      adultsInput.reportValidity();
    }
    return false;
  }

  if (tourPackageSelect) {
    tourPackageSelect.setCustomValidity('');
  }

  if (!form.checkValidity()) {
    setFormStatus(false, 'Please complete all required inquiry details.');
    form.reportValidity();
    return false;
  }

  const firstName = (form.querySelector('[name="firstName"]')?.value || '').trim();
  const lastName = (form.querySelector('[name="lastName"]')?.value || '').trim();
  const fullName = [firstName, lastName].filter(Boolean).join(' ').trim();
  const hiddenName = form.querySelector('[name="name"]');

  if (hiddenName) {
    hiddenName.value = fullName || 'Inquiry Visitor';
  }
  return true;
};

export default function InquiryForm() {
  const phoneRef = useRef(null);
  const hiddenPhoneRef = useRef(null);
  const travelDateRef = useRef(null);
  const tourPackageRef = useRef(null);
  const childrenRef = useRef(null);
  // Honeymoon packages lock the children count at 0.
  const [honeymoon, setHoneymoon] = useState(false);

  const syncChildrenAvailability = (selectedTour) => {
    const isHoneymoonTour = (selectedTour || '').toLowerCase().includes('honeymoon');
    setHoneymoon(isHoneymoonTour);
    if (isHoneymoonTour) {
      childrenRef.current.value = '0';
    }
  };

  useEffect(() => {
    travelDateRef.current.min = localToday();
    syncChildrenAvailability(tourPackageRef.current.value);
  }, []);

  // intl-tel-input (global from the page's CDN script) with the same options and phone sync as the original page.
  useEffect(() => {
    const phoneInput = phoneRef.current;
    const hiddenPhoneInput = hiddenPhoneRef.current;
    const inquiryForm = phoneInput.form;

    if (typeof window.intlTelInput !== 'function') {
      return;
    }

    const iti = window.intlTelInput(phoneInput, {
      initialCountry: 'lk',
      preferredCountries: ['lk', 'it', 'us', 'gb', 'de', 'fr', 'au', 'ca'],
      nationalMode: true,
      separateDialCode: true,
      autoPlaceholder: 'polite',
      utilsScript: 'https://cdn.jsdelivr.net/npm/intl-tel-input@25.12.2/build/js/utils.js',
    });

    const syncPhoneValue = () => {
      const trimmedValue = phoneInput.value.trim();

      if (!trimmedValue) {
        hiddenPhoneInput.value = '';
        phoneInput.setCustomValidity('Please enter your phone or WhatsApp number.');
        return;
      }

      const utilsReady = typeof window.intlTelInputUtils !== 'undefined';

      if (utilsReady && iti.isValidNumber()) {
        hiddenPhoneInput.value = iti.getNumber();
        phoneInput.setCustomValidity('');
        return;
      }

      const numericOnly = trimmedValue.replace(/\D/g, '');
      if (numericOnly.length >= 7 && numericOnly.length <= 15) {
        const countryData = iti.getSelectedCountryData();
        const dialCode = countryData && countryData.dialCode ? countryData.dialCode : '';
        const localNumber = numericOnly.replace(/^0+/, '');
        hiddenPhoneInput.value = dialCode ? `+${dialCode}${localNumber || numericOnly}` : `+${numericOnly}`;
        phoneInput.setCustomValidity('');
        return;
      }

      hiddenPhoneInput.value = '';
      phoneInput.setCustomValidity('Please enter a valid phone number.');
    };

    phoneInput.addEventListener('input', syncPhoneValue);
    phoneInput.addEventListener('countrychange', syncPhoneValue);
    phoneInput.addEventListener('blur', syncPhoneValue);

    // Capture phase on the form: runs before React's submit handler.
    inquiryForm.addEventListener(
      'submit',
      () => {
        syncPhoneValue();
      },
      true,
    );
  }, []);

  return (
    <Web3Form id="inquiryForm" validate={validateInquiry}>
      <input type="hidden" name="access_key" defaultValue="25ce49e8-3285-431c-9b70-ccd280aa516e" />
      <input type="hidden" name="name" defaultValue="" />
      <input type="hidden" name="subject" defaultValue="New Tour Inquiry - Golden Island Tours" />
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">First Name *</label>
          <input type="text" name="firstName" className="form-control" required placeholder="John" />
        </div>
        <div className="form-group">
          <label className="form-label">Last Name *</label>
          <input type="text" name="lastName" className="form-control" required placeholder="Doe" />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input type="email" name="email" className="form-control" required placeholder="john@example.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number / WhatsApp</label>
          <input
            type="tel"
            id="inquiryPhoneInput"
            ref={phoneRef}
            className="form-control"
            required
            placeholder=""
            autoComplete="tel"
          />
          <input type="hidden" id="inquiryPhone" name="phone" ref={hiddenPhoneRef} />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Expected Travel Date</label>
          <input
            type="date"
            id="inquiryTravelDate"
            name="travelDate"
            className="form-control"
            required
            ref={travelDateRef}
            onInput={clearCustomValidity}
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label" htmlFor="inquiryTourPackage">
            Tour Package
          </label>
          <select
            id="inquiryTourPackage"
            name="tourPackage"
            className="form-control"
            required
            defaultValue=""
            ref={tourPackageRef}
            onChange={(event) => syncChildrenAvailability(event.target.value)}
          >
            <option value="">Choose a tour package</option>
            <option value="East Coast Tour">East Coast Tour</option>
            <option value="North Coast Tour">North Coast Tour</option>
            <option value="Honeymoon Package 1">Honeymoon Package 1</option>
            <option value="Honeymoon Package 2">Honeymoon Package 2</option>
            <option value="Other Packages">Other Packages</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Number of Adults</label>
          <input
            id="inquiryAdults"
            onInput={clearCustomValidity}
            name="adults"
            className="form-control"
            type="number"
            min="0"
            step="1"
            list="inquiryAdultsOptions"
            required
            placeholder="Select or type adults"
          />
          <datalist id="inquiryAdultsOptions">
            <option value="1"></option>
            <option value="2"></option>
            <option value="3"></option>
            <option value="4"></option>
            <option value="5"></option>
            <option value="6"></option>
          </datalist>
        </div>
        <div className="form-group">
          <label className="form-label">Number of Children</label>
          <input
            id="inquiryChildren"
            ref={childrenRef}
            onInput={clearCustomValidity}
            disabled={honeymoon}
            title={honeymoon ? 'Children selection is disabled for honeymoon packages.' : undefined}
            name="children"
            className="form-control"
            type="number"
            min="0"
            step="1"
            list="inquiryChildrenOptions"
            required
            placeholder="Select or type children"
          />
          <datalist id="inquiryChildrenOptions">
            <option value="0"></option>
            <option value="1"></option>
            <option value="2"></option>
            <option value="3"></option>
            <option value="4"></option>
            <option value="5"></option>
          </datalist>
        </div>
        <div className="form-group full-width">
          <label className="form-label">Tell us about your ideal trip</label>
          <textarea
            name="message"
            className="form-control"
            required
            placeholder="What destinations, hotels, or experiences are you looking for?"
          ></textarea>
        </div>
        <div className="form-group full-width" style={{ textAlign: 'center', marginTop: '1rem' }}>
          <SubmitButton className="btn-primary" style={{ width: 'auto', minWidth: '200px' }}>
            SEND INQUIRY
          </SubmitButton>
        </div>
      </div>
    </Web3Form>
  );
}
