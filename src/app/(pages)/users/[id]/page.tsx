import {FC} from "react";
import {PageParams} from "@/src/models/PageParams";
import {getUserById} from "@/src/services/api.service";
import "./user-page.css";

const UserPage: FC<PageParams> = async ({params}) => {
    const {id} = await params;

    const user = await getUserById(id);

    return (
        <div className="user-page">
            <h1>User</h1>
            <div className="user-main-info">
                <span className="user-id">Id: {user.id}</span>
                <span className="user-name">Name: {user.name}</span>
                <span className="user-username">Username: {user.username}</span>
                <span className="user-email">Email: {user.email}</span>
            </div>

            <div className="user-company-info">
                <h2>Company</h2>
                <span className="user-company">Company: {user.company.name}</span>
                <span className="user-catch-phrase">Catch phrase: {user.company.catchPhrase}</span>
                <span className="user-bs">BS: {user.company.bs}</span>
            </div>

            <div className="user-address-info">
                <h2>Address</h2>
                <span className="user-city">City: {user.address.city}</span>
                <span className="user-street">Street: {user.address.street}</span>
                <span className="user-suite">Suite: {user.address.suite}</span>
                <span className="user-zipcode">Zipcode: {user.address.zipcode}</span>

                <div className="address-geo-block">
                    <h3>Geo</h3>
                    <span className="geo-lat">Lat: {user.address.geo.lat}</span>
                    <span className="geo-lng">Lng: {user.address.geo.lng}</span>
                </div>
            </div>

            <div className="user-additional-info">
                <span className="user-phone">Phone: {user.phone}</span>
                <span className="user-website">Website: {user.website}</span>
            </div>
        </div>
    );
};

export default UserPage;
