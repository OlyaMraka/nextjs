export type Post = {
   userId: number;
   id: number;
   title: string;
   body: string;
}

export type PostComponentProps = {
   post: Post;
}
