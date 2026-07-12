import {FC} from "react";
import {PageParams} from "@/src/models/PageParams";
import {getPostById} from "@/src/services/api.service";
import "./post-page.css";

const PostPage: FC<PageParams> = async ({params}) => {
    const {id} = await params;

    const post = await getPostById(id);

    return (
        <div className="post-page">
            <h1>Post</h1>
            <div className="post-additional-info">
                <span>Id: {post.id}</span>
                <span>User id: {post.userId}</span>
            </div>
            <div className="post-content">
                <h2>{post.title}</h2>
                <p>{post.body}</p>
            </div>
        </div>
    );
};

export default PostPage;
