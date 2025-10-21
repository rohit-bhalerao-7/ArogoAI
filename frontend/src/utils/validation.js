// src/utils/validation.js
import React from 'react';

export const validationRules = {
  name: {
    required: 'Name is required',
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters'
    },
    maxLength: {
      value: 50,
      message: 'Name must not exceed 50 characters'
    },
    pattern: {
      value: /^[a-zA-Z\s\-'.]+$/,
      message: 'Name can only contain letters, spaces, hyphens, apostrophes, and periods'
    }
  },
  
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address'
    }
  },
  
  mobile: {
    required: 'Mobile number is required',
    pattern: {
      value: /^\d{10,15}$/,
      message: 'Mobile number must contain 10-15 digits'
    }
  },
  
  age: {
    required: 'Age is required',
    min: {
      value: 1,
      message: 'Age must be at least 1'
    },
    max: {
      value: 120,
      message: 'Age must not exceed 120'
    }
  },
  
  height: {
    required: 'Height is required',
    min: {
      value: 30,
      message: 'Height must be at least 30 cm'
    },
    max: {
      value: 300,
      message: 'Height must not exceed 300 cm'
    }
  },
  
  weight: {
    required: 'Weight is required',
    min: {
      value: 1,
      message: 'Weight must be at least 1 kg'
    },
    max: {
      value: 700,
      message: 'Weight must not exceed 700 kg'
    }
  }
};

export const validateField = (name, value, rules) => {
  const fieldRules = rules[name];
  if (!fieldRules) return null;

  // Required validation
  if (fieldRules.required && (!value || value.toString().trim() === '')) {
    return fieldRules.required;
  }

  if (!value) return null; // Skip other validations if value is empty but not required

  const stringValue = value.toString().trim();

  // MinLength validation
  if (fieldRules.minLength && stringValue.length < fieldRules.minLength.value) {
    return fieldRules.minLength.message;
  }

  // MaxLength validation
  if (fieldRules.maxLength && stringValue.length > fieldRules.maxLength.value) {
    return fieldRules.maxLength.message;
  }

  // Pattern validation
  if (fieldRules.pattern && !fieldRules.pattern.value.test(stringValue)) {
    return fieldRules.pattern.message;
  }

  // Min validation (for numbers)
  if (fieldRules.min && Number(value) < fieldRules.min.value) {
    return fieldRules.min.message;
  }

  // Max validation (for numbers)
  if (fieldRules.max && Number(value) > fieldRules.max.value) {
    return fieldRules.max.message;
  }

  return null;
};

export const validateForm = (formData, rules) => {
  const errors = {};
  let hasErrors = false;

  Object.keys(formData).forEach(field => {
    const error = validateField(field, formData[field], rules);
    if (error) {
      errors[field] = error;
      hasErrors = true;
    }
  });

  return { errors, hasErrors };
};

// Real-time validation hook
export const useFormValidation = (initialData, rules) => {
  const [data, setData] = React.useState(initialData);
  const [errors, setErrors] = React.useState({});
  const [touched, setTouched] = React.useState({});

  const validateField = (name, value) => {
    const error = validateField(name, value, rules);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
    return !error;
  };

  const handleChange = (name, value) => {
    setData(prev => ({
      ...prev,
      [name]: value
    }));

    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (name) => {
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    validateField(name, data[name]);
  };

  const validateAll = () => {
    const validation = validateForm(data, rules);
    setErrors(validation.errors);
    setTouched(
      Object.keys(data).reduce((acc, key) => ({
        ...acc,
        [key]: true
      }), {})
    );
    return !validation.hasErrors;
  };

  return {
    data,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    isValid: Object.keys(errors).length === 0
  };
};