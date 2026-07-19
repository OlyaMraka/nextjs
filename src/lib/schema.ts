import {z} from "zod";

export const carSchema = z.object({
    brand: z.string().min(1, "The minimum brand length must be 1 character.")
        .max(20, "The maximum brand length must be 20 characters."),

    price: z.coerce.number().min(0, "The price of the car must not be negative.")
        .max(1000000, "Maximum car price: 1,000,000."),

    year: z.coerce.number().min(1990, "The year of the car must not be less than 1990.")
        .max(2026, "The year of the car must not be greater than 2026.")
});

export type CarSchema = z.input<typeof carSchema>;
