import type {FC} from "react";
import "./post-component.css";
import {PostComponentProps} from "@/src/models/Post";
import Link from "next/link";

const PostComponent: FC<PostComponentProps> = ({post}) => {
    return (
        <div className="post-block">
            <h2 className="post-title">{post.title}</h2>
            <h3 className="post-userId">User id: {post.userId}</h3>
            <h3 className="post-id">Id: {post.id}</h3>
            <p className="post-body">Body: {post.body}</p>
            <Link className="go-to-post" href={`/posts/${post.id}`}>Go to post</Link>
        </div>
    );
};

export default PostComponent;
