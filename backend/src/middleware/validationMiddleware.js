import Joi from 'joi';

export const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    req.validatedBody = value;
    next();
  };
};

export const registerSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const createPromptSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().max(500).required(),
  content: Joi.string().required(),
  tags: Joi.array().items(Joi.string()),
  category: Joi.string().valid('Coding', 'Design', 'Marketing', 'Writing', 'SEO', 'Other').required(),
});

export const commentSchema = Joi.object({
  text: Joi.string().max(500).required(),
});
