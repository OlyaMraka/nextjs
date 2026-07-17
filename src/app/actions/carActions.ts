"use server";

import {Car} from "@/src/models/Car";
import {redirect} from "next/navigation";
import {createCarAsync, getCarsAsync} from "@/src/services/api.service";

export const createCar = async (formData: FormData) => {
    const data = {
        brand: String(formData.get("brand") ?? ""),
        price: Number(formData.get("price") ?? 0),
        year: Number(formData.get("year") ?? 0),
    };

    await createCarAsync(data);

    redirect("/cars");
}

export const getCars = async (): Promise<Car[]>  => {
    return await getCarsAsync();
}
