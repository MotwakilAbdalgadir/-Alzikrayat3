const Joi = require('joi');

// Joi schemas for incoming request bodies
const registerSchema = Joi.object({
  firstName: Joi.string().trim().required(),
  lastName: Joi.string().trim().required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(6).required(),
  location: Joi.string().trim().allow('').optional(),
  description: Joi.string().trim().allow('').optional(),
  occupation: Joi.string().trim().allow('').optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required(),
});

const photoSchema = Joi.object({
  title: Joi.string().trim().max(100).required(),
  description: Joi.string().trim().max(1000).allow('').optional(),
});

const commentSchema = Joi.object({
  comment: Joi.string().trim().max(1000).required(),
});

// Factory returning a middleware that validates req.body against a schema
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: error.details.map((d) => d.message),
    });
  }
  req.body = value;
  next();
};

module.exports = {
  validateRegister: validate(registerSchema),
  validateLogin: validate(loginSchema),
  validatePhoto: validate(photoSchema),
  validateComment: validate(commentSchema),
};
