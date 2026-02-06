import axios from 'axios';
import { useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Context } from '../Context/Context';
import Button from 'react-bootstrap/Button';

export default function Profile() {
  const { Token } = useContext(Context);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUserData() {
      try {
        const { data } = await axios.get(
          'https://linked-posts.routemisr.com/users/profile-data',
          {
            headers: {
              token: Token,
            },
          }
        );

        if (data.message === 'success') {
          setUser(data.user);
          console.log(data.user);
        }
      } catch (error) {
        toast.error(error);
      }
    }

    getUserData();
  }, []);

  if (user === null) return<div className='tex-center p-1'> <i className="fa fa-spin fa-spinner fs-1" aria-hidden="true"></i></div>;

  return (
    <div className="flex justify-center p-8">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-sm w-full text-center">
        <div className="mb-6">
          <img
            src={user?.photo}
            alt={user?.name}
            className="w-28 h-28 rounded-full object-cover border-2 border-gray-200 mx-auto"
          />
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-gray-800">{user?.name}</h2>

          <div className="flex flex-col gap-1 p-3 bg-gray-50 rounded-lg">
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Email
            </span>
            <span className="text-gray-800">{user?.email}</span>
          </div>

          <div className="flex flex-col gap-1 p-3 bg-gray-50 rounded-lg">
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Member Since
            </span>
            <span className="text-gray-800">
              {new Date(user?.createdAt).toLocaleString()}
            </span>
          </div>

          <div className="flex flex-col gap-1 p-3 bg-gray-50 rounded-lg">
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Date Of Birth
            </span>
            <span className="text-gray-800">{user?.dateOfBirth}</span>
          </div>
        </div>

          <Button variant="primary" >
            Change Password
          </Button>
      </div>
    </div>
  )
}
