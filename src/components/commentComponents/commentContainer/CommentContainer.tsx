import {type FC} from "react";
import "./comment-container.css";
import {getComments} from "@/src/services/api.service";
import CommentComponent from "@/src/components/commentComponents/commentComponent/CommentComponent";

const CommentContainer: FC = async () => {

    const commentList = await getComments();

    return (
        <div className="comment-container">
            {
                commentList.map((comment) =>
                    (<CommentComponent key={comment.id} comment={comment}/>))
            }
        </div>
    );
};

export default CommentContainer;
