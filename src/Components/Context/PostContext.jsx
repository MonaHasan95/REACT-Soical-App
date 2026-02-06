import { createContext, useContext, useState } from 'react';
import axios from 'axios';
import { Context } from './Context';

export let PostContext = createContext();

export function PostContextProvider(props) {
  const [posts, setPosts] = useState(null);
  const { Token } = useContext(Context);

  async function getAllPosts() {
    try {
      const { data } = await axios.get(
        'https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt',
        {
          headers: {
            token: Token,
          },
        }
      );

      if (data.message === 'success') {
        setPosts(data.posts);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <PostContext.Provider value={{ getAllPosts, posts }}>
      {props.children}
    </PostContext.Provider>
  );
}
