import {type FC} from "react";
import "./post-container.css";
import {getPosts} from "@/src/services/api.service";
import PostComponent from "@/src/components/postComponents/postComponent/PostComponent";

const PostContainer: FC = async () => {

    const postList = await getPosts();

    return (
        <div className="post-container">
            <h2>Source: Json Placeholder</h2>
            <div className="p-container">
                {
                    postList.map((post) => (<PostComponent key={post.id} post={post}/>) )
                }
            </div>
        </div>
    );
};

export default PostContainer;
