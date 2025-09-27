import React from 'react';
import { useParams } from 'react-router-dom';
import UserForm from '../components/users/UserForm';

const UserFormPage = () => {
  const { id } = useParams();
  const mode = id ? 'edit' : 'create';

  return <UserForm userId={id} mode={mode} />;
};

export default UserFormPage;


// import React from 'react';
// import { useParams } from 'react-router-dom';
// import UserForm from '../components/users/UserForm';

// const UserFormPage = () => {
//   const { id } = useParams();
//   const mode = id ? 'edit' : 'create';

//   return <UserForm userId={id} mode={mode} />;
// };

// export default UserFormPage;