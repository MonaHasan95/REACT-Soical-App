import axios from 'axios';
import { useContext, useEffect } from 'react';
import { TiDelete } from 'react-icons/ti';
import { NavLink } from 'react-router-dom';
import { PostContext } from '../Context/PostContext';
import { Context } from '../Context/Context';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function Home() {
  const { Token } = useContext(Context);
  const { getAllPosts, posts } = useContext(PostContext);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      body: '',
      image: null,
    },
  });

  async function onSubmitForm(values) {
    const form = new FormData();

    form.append('body', values.body);

    if (values?.image?.length >= 0) form.append('image', values.image[0]);

    try {
      const { data } = await axios.post(
        'https://NavLinked-posts.routemisr.com/posts',
        form,
        {
          headers: {
            token: Token,
          },
        }
      );

      if (data.message === 'success') {
        toast.success('Post Was Added...', {
          position: 'top-right',
          icon: '🩵',
          duration: 5000,
        });
        getAllPosts();
      }
    } catch (error) {
      toast.error('Wrong: The post is not added!');
      console.log(error);
    } finally {
      reset();
    }
  }

  useEffect(() => {
    getAllPosts();
  }, []);

  async function deletePost(postId) {
    try {
      const { data } = await axios.delete(
        `https://NavLinked-posts.routemisr.com/posts/${postId}`,
        {
          headers: {
            token: Token,
          },
        }
      );
      if (data.message === 'success') {
        getAllPosts();
      }
    } catch (error) {
      console.log(error);
    }
  }

  if (posts === null) return <div className='tex-center p-1'> <i className="fa fa-spin fa-spinner fs-1" aria-hidden="true"></i></div>;

  return (
    <>
      <Form onSubmit={handleSubmit(onSubmitForm)}>
        <div className="d-flex d-flex-col items-center g-44 mt-5 bg-gray-200 p-4 rounded-md">
          <Form.Control
            {...register('body')}
            className="bg-white rounded-md py-2 px-4 w-8/12"
            type="text"
            placeholder="Enter Caption..."
          />

          <Form.Control
            {...register('image')}
            className="bg-white rounded-md py-2 px-4 w-8/12 cursor-pointer "
            type="file"
          />

          <Button variant="primary" type="submit" >
            Post
          </Button>
        </div>
      </Form>

      <div className="mt-5">
        {posts?.map(post => {
          return (
            <div
              key={post._id}
              className="bg-light p-3 rounded  mb-4  text-dark"
            >
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex g-4 align-items-center">
                  <img
                    src={post.user.photo}
                    className="w-25 rounded-circle"
                    alt=""
                  />
                  <h4>{post.user.name}</h4>
                </div>

                <div>
                  <TiDelete
                    className=" text-bg-primary fs-1 cursor-pointer"
                    onClick={() => {
                      deletePost(post._id);
                    }}
                  />
                </div>
              </div>
              <span className="fs-6">{post.createdAt.slice(0, 10)}</span>
              <NavLink key={post.id} to={`/postdetails/${post.id}`} className=" text-muted text-decoration-none">
                <h5 className="my-3">{post.body}</h5>
              </NavLink>
              <img src={post.image} className="rounded" alt="" />
              {/* Post Footer(Comment) */}
              <div className=" bg-light ps-3 py-3 rounded mt-1">
                <h5>{post?.comments[0]?.commentCreator?.name}</h5>
                <h6>{post?.comments[0]?.content}</h6>
                <span> {post?.comments[0]?.createdAt}</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
