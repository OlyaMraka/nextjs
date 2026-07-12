import {User} from "@/src/models/User";
import {CommentType} from "@/src/models/Comment";
import {Post} from "@/src/models/Post";

export const getUsers = async (): Promise<User[]> => {
    return await fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json());
}

export const getComments = async (): Promise<CommentType[]> => {
    return await fetch("https://jsonplaceholder.typicode.com/comments")
        .then(response => response.json());
}

export const getPosts = async (): Promise<Post[]> => {
    return await fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json());
}

export const getUserById = async (id: number): Promise<User> => {
    return await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(response => response.json());
}

export const getCommentById = async (id: number): Promise<CommentType> => {
    return await fetch(`https://jsonplaceholder.typicode.com/comments/${id}`)
        .then(response => response.json());
}

export const getPostById = async (id: number): Promise<Post> => {
    return await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => response.json());
}
