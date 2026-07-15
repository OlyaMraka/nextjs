import {FC} from "react";
import {getCars} from "@/src/app/actions/carActions";
import CarCard from "@/src/components/carCardComponent/CarCard";
import "./cars-page.css";

const CarsPage: FC = async () => {
    const cars = await getCars();

    return (
        <div className="cars-page">
            <h1>Cars: </h1>
            <div className="car-container">
                {
                    cars && cars.map(car => (<CarCard key={car.id} car={car}/>))
                }
            </div>
        </div>
    );
};

export default CarsPage;
