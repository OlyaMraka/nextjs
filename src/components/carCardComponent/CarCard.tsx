import {FC} from "react";
import {CarCardProps} from "@/src/models/Car";
import "./car-card.css";

const CarCard: FC<CarCardProps> = ({car}) => {
    return (
        <div className="car-card-block">
            <span className="car-id">Id: {car.id}</span>
            <span className="car-brand">Brand: {car.brand}</span>
            <span className="car-price">Price: {car.price}</span>
            <span className="car-year">Year: {car.year}</span>
        </div>
    );
};

export default CarCard;
