import {type FC} from "react";

import "./users-container.css";
import {getUsers} from "@/src/services/api.service";
import UserComponent from "@/src/components/userComponents/userComponent/UserComponent";

const UsersContainer: FC = async () => {

    const usersList = await getUsers();

    return (
        <div className="users-container">
            <h2>Source: Json Placeholder</h2>
            <div className="u-container">
                {
                    usersList.map((user) => (<UserComponent key={user.id} user={user}/>))
                }
            </div>
        </div>
    );
};

export default UsersContainer;