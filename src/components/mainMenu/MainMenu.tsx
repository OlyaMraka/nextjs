import {FC} from "react";
import Link from "next/link";
import "./main-menu.css";

const MainMeny: FC = () => {
    return (
        <div className="main-menu-block">
            <ul>
                <li><Link href={"/users"}>Users</Link></li>
                <li><Link href={"/posts"}>Posts</Link></li>
                <li><Link href={"/comments"}>Comments</Link></li>
            </ul>
        </div>
    );
};

export default MainMeny;
