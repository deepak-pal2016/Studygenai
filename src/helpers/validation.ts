import * as Yup from 'yup';

const signinSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required.')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Please enter a valid email address.',
    ),

  password: Yup.string().required('Password is required.'),
});

const signupSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required.')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Please enter a valid email address.',
    ),

  mobile: Yup.string()
    .required('Mobile number is required.')
    .matches(/^[0-9]+$/, 'Only numbers are allowed.')
    .length(10, 'Mobile number must be exactly 10 digits.'),
  password: Yup.string().required('Password is required.'),
});

export { signinSchema, signupSchema };
