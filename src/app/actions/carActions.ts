"use server";

import {Car} from "@/src/models/Car";
import {redirect} from "next/navigation";
import {carSchema} from "@/src/lib/schema";

export const createCar = async (formData: FormData) => {
    const data = {
        brand: formData.get("brand"),
        price: formData.get("price"),
        year: formData.get("year"),
    };

    const result = carSchema.safeParse(data);

    if(!result.success) {
        console.log("Invalid input");
        return;
    }

    await fetch("http://bigbird.space/carsAPI/v1/cars", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    redirect("/cars");
}

export const getCars = async (): Promise<Car[]>  => {
    return await fetch("http://bigbird.space/carsAPI/v1/cars")
        .then(res => res.json());
}
