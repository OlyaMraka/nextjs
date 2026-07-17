import {Car, MyFormProps} from "@/src/models/Car";

export const createCarAsync = async (data: { brand: string, price: number, year: number }) => {
    await fetch("http://bigbird.space/carsAPI/v1/cars", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
};

export const getCarsAsync = async (): Promise<Car[]> => {
    return await fetch("http://bigbird.space/carsAPI/v1/cars")
        .then(res => res.json());
}