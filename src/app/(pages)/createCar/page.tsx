import {FC} from "react";
import CarForm from "@/src/components/createCarFormComponent/CreateCarForm";
import "./create-car-page.css";

const CreateCarPage: FC = () => {
    return (
        <div className="create-car-page">
            <h1>Create your own car</h1>
            <p className="page-description">
                Fill in the information below to add a new car.
            </p>
            <CarForm/>
        </div>
    );
};

export default CreateCarPage;
