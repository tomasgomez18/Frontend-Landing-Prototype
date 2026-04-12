import { useState } from "react";

export const useForm = (initialState, validate) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };
  const handleBlur = () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
  };
  return { values, errors, handleChange, handleBlur, setErrors };
};
