import {FC} from "react";
import {getCommentById} from "@/src/services/api.service";
import "./comment-page.css";
import {PageParams} from "@/src/models/PageParams";

const CommentPage: FC<PageParams> = async ({params}) => {
    const {id} = await params;

    const comment = await getCommentById(id);

    return (
        <div className="comment-page">
            <h1>Comment</h1>
            <div className="comment-additional-info">
                <span className="comment-id">Id: {comment.id}</span>
                <span className="comment-post-id">Post id: {comment.postId}</span>
                <span className="comment-name">Name: {comment.name}</span>
                <span className="comment-email">Email: {comment.email}</span>
            </div>

            <div className="comment-content">
                <p className="comment-body">{comment.body}</p>
            </div>
        </div>
    );
};

export default CommentPage;
