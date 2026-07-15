import {FC} from "react";
import Link from "next/link";
import "./main-menu.css";

const MainMenu: FC = () => {
    return (
        <div className="main-menu">
            <ul>
                <li><Link href={"/cars"}>Cars</Link></li>
                <li><Link href={"/createCar"}>Create car</Link></li>
            </ul>
        </div>
    );
};

export default MainMenu;
