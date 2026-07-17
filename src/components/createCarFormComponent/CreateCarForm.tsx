"use client";

import {FC} from "react";
import "./create-car-form.css";
import {useForm} from "react-hook-form";
import {CarValidator} from "@/src/lib/schema";
import {createCar} from "@/src/app/actions/carActions";
import {joiResolver} from "@hookform/resolvers/joi";
import {MyFormProps} from "@/src/models/Car";

const CarForm: FC = () => {
    const { register, formState: {errors, isValid} } = useForm<MyFormProps>({
        mode: "onChange",
        resolver: joiResolver(CarValidator)
    });

    return (
        <div>
            <form action={createCar} className="create-car-form">
                <label>
                    Brand:
                    <input {...register("brand")} type="text" name="brand" placeholder="Brand"/>
                    { errors.brand && (<span className="error">{errors.brand.message}</span>) }
                </label>

                <label>
                    Price:
                    <input {...register("price", { valueAsNumber: true })} type="number" name="price" placeholder="Price"/>
                    {errors.price && (<span className="error">{errors.price.message}</span>)}
                </label>

                <label>
                    Year:
                    <input {...register("year", { valueAsNumber: true })} type="number" name="year" placeholder="Year"/>
                    {errors.year && (<span className="error">{errors.year.message}</span>)}
                </label>

                <button disabled={!isValid} type="submit">Create car</button>
            </form>
        </div>
    );
};

export default CarForm;
