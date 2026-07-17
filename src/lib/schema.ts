import Joi from "joi";

export const CarValidator = Joi.object({
    brand: Joi.string()
        .pattern(/^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$/)
        .min(1)
        .max(20)
        .required()
        .messages({
            "string.pattern.base": "The brand must contain only Ukrainian" +
                " or English alphabet letters and be between 1 and 20 characters long",
            "string.empty" : "Brand required!",
            "string.min" : "The minimum brand length must be 1 character.",
            "string.max" : "The maximum brand length must be 20 characters."
        }),

    price: Joi.number()
        .min(0)
        .max(1000000)
        .messages({
            "number.max" : "Maximum car price: 1,000,000.",
            "number.min" : "The price of the car must not be negative."
        }),

    year: Joi.number()
        .min(1990)
        .max(2026)
        .messages({
            "number.min" : "The year of the car must not be less than 1990.",
            "number.max" : "The year of the car must not be greater than 2026."
        })
});
