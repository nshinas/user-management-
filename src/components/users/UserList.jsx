import React, { useState, useEffect } from 'react';
import { Search, Plus, AlertTriangle, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usersAPI } from '../../services/api';
import UserTable from './UserTable';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Pagination from '../common/Pagination';
import toast from 'react-hot-toast';

const UserList = () => {
  const navigate = useNavigate();
  
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, user: null });

  useEffect(() => {
    loadUsers();
  }, [currentPage, searchTerm, statusFilter]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        status: statusFilter || undefined,
        search: searchTerm || undefined
      };
      
      const response = await usersAPI.getUsers(params);
      
      if (response.status && response.data) {
        setUsers(Array.isArray(response.data) ? response.data : []);
        // Calculate pagination if API doesn't provide it
        setTotalPages(Math.ceil((response.data?.length || 0) / 10));
      }
    } catch (error) {
      console.error('Failed to load users:', error);
      toast.error('Failed to load users');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleStatusFilter = (e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handleEdit = (user) => {
    navigate(`/users/edit/${user.id}`);
  };

  const handleDelete = (user) => {
    setDeleteModal({ isOpen: true, user });
  };

  const confirmDelete = async () => {
    try {
      await usersAPI.deleteUser(deleteModal.user.id);
      toast.success('User deleted successfully!');
      setDeleteModal({ isOpen: false, user: null });
      loadUsers(); // Reload the list
    } catch (error) {
      console.error('Failed to delete user:', error);
      toast.error('Failed to delete user');
    }
  };

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await usersAPI.updateUserStatus(userId, newStatus);
      toast.success('Status updated successfully!');
      loadUsers(); // Reload the list
    } catch (error) {
      console.error('Failed to update status:', error);
      toast.error('Failed to update status');
    }
  };

  // Filter users based on search and status
  const filteredUsers = users.filter(user => {
    const matchesSearch = searchTerm === '' || 
      `${user.first_name} ${user.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === '' || 
      (statusFilter === '1' && user.status) ||
      (statusFilter === '0' && !user.status);
    
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const usersPerPage = 10;
  const startIndex = (currentPage - 1) * usersPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);
  const totalFilteredPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Users</h1>
            <Button onClick={() => navigate('/users/create')}>
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={handleSearch}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={handleStatusFilter}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Status</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center text-sm text-gray-600">
              Showing {paginatedUsers.length} of {filteredUsers.length} users
            </div>
          </div>
        </div>

        {/* User Table */}
        <UserTable
          users={paginatedUsers}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          loading={loading}
        />

        {/* Pagination */}
        {totalFilteredPages > 1 && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalFilteredPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, user: null })}
          title="Confirm Delete"
        >
          <div className="text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete user{' '}
              <strong>
                {deleteModal.user?.first_name} {deleteModal.user?.last_name}
              </strong>?
              <br />
              This action cannot be undone.
            </p>
            <div className="flex justify-center space-x-4">
              <Button
                variant="secondary"
                onClick={() => setDeleteModal({ isOpen: false, user: null })}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={confirmDelete}
              >
                Delete User
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default UserList;




// import React, { useState, useEffect } from 'react';
// import { Search, Plus, AlertTriangle, Check } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { usersAPI } from '../../services/api';
// import UserTable from './UserTable';
// import Button from '../common/Button';
// import Modal from '../common/Modal';
// import Pagination from '../common/Pagination';
// import toast from 'react-hot-toast';

// const UserList = () => {
//   const navigate = useNavigate();
  
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [deleteModal, setDeleteModal] = useState({ isOpen: false, user: null });

//   useEffect(() => {
//     loadUsers();
//   }, [currentPage, searchTerm, statusFilter]);

//   const loadUsers = async () => {
//     try {
//       setLoading(true);
//       const params = {
//         page: currentPage,
//         status: statusFilter || undefined,
//         search: searchTerm || undefined
//       };
      
//       const response = await usersAPI.getUsers(params);
      
//       if (response.status && response.data) {
//         setUsers(Array.isArray(response.data) ? response.data : []);
//         // Calculate pagination if API doesn't provide it
//         setTotalPages(Math.ceil((response.data?.length || 0) / 10));
//       }
//     } catch (error) {
//       console.error('Failed to load users:', error);
//       toast.error('Failed to load users');
//       setUsers([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//     setCurrentPage(1); // Reset to first page when searching
//   };

//   const handleStatusFilter = (e) => {
//     setStatusFilter(e.target.value);
//     setCurrentPage(1); // Reset to first page when filtering
//   };

//   const handleEdit = (user) => {
//     navigate(`/users/edit/${user.id}`);
//   };

//   const handleDelete = (user) => {
//     setDeleteModal({ isOpen: true, user });
//   };

//   const confirmDelete = async () => {
//     try {
//       await usersAPI.deleteUser(deleteModal.user.id);
//       toast.success('User deleted successfully!');
//       setDeleteModal({ isOpen: false, user: null });
//       loadUsers(); // Reload the list
//     } catch (error) {
//       console.error('Failed to delete user:', error);
//       toast.error('Failed to delete user');
//     }
//   };

//   const handleStatusChange = async (userId, newStatus) => {
//     try {
//       await usersAPI.updateUserStatus(userId, newStatus);
//       toast.success('Status updated successfully!');
//       loadUsers(); // Reload the list
//     } catch (error) {
//       console.error('Failed to update status:', error);
//       toast.error('Failed to update status');
//     }
//   };

//   // Filter users based on search and status
//   const filteredUsers = users.filter(user => {
//     const matchesSearch = searchTerm === '' || 
//       `${user.first_name} ${user.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesStatus = statusFilter === '' || 
//       (statusFilter === '1' && user.status) ||
//       (statusFilter === '0' && !user.status);
    
//     return matchesSearch && matchesStatus;
//   });

//   // Pagination
//   const usersPerPage = 10;
//   const startIndex = (currentPage - 1) * usersPerPage;
//   const paginatedUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);
//   const totalFilteredPages = Math.ceil(filteredUsers.length / usersPerPage);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex justify-between items-center">
//             <h1 className="text-3xl font-bold text-gray-900">Users</h1>
//             <Button onClick={() => navigate('/users/create')}>
//               <Plus className="w-4 h-4 mr-2" />
//               Add User
//             </Button>
//           </div>
//         </div>

//         {/* Filters */}
//         <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {/* Search */}
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//               <input
//                 type="text"
//                 placeholder="Search by name or email..."
//                 value={searchTerm}
//                 onChange={handleSearch}
//                 className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>

//             {/* Status Filter */}
//             <div>
//               <select
//                 value={statusFilter}
//                 onChange={handleStatusFilter}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <option value="">All Status</option>
//                 <option value="1">Active</option>
//                 <option value="0">Inactive</option>
//               </select>
//             </div>

//             {/* Results Count */}
//             <div className="flex items-center text-sm text-gray-600">
//               Showing {paginatedUsers.length} of {filteredUsers.length} users
//             </div>
//           </div>
//         </div>

//         {/* User Table */}
//         <UserTable
//           users={paginatedUsers}
//           onEdit={handleEdit}
//           onDelete={handleDelete}
//           onStatusChange={handleStatusChange}
//           loading={loading}
//         />

//         {/* Pagination */}
//         {totalFilteredPages > 1 && (
//           <div className="mt-6">
//             <Pagination
//               currentPage={currentPage}
//               totalPages={totalFilteredPages}
//               onPageChange={setCurrentPage}
//             />
//           </div>
//         )}

//         {/* Delete Confirmation Modal */}
//         <Modal
//           isOpen={deleteModal.isOpen}
//           onClose={() => setDeleteModal({ isOpen: false, user: null })}
//           title="Confirm Delete"
//         >
//           <div className="text-center">
//             <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
//             <p className="text-gray-700 mb-6">
//               Are you sure you want to delete user{' '}
//               <strong>
//                 {deleteModal.user?.first_name} {deleteModal.user?.last_name}
//               </strong>?
//               <br />
//               This action cannot be undone.
//             </p>
//             <div className="flex justify-center space-x-4">
//               <Button
//                 variant="secondary"
//                 onClick={() => setDeleteModal({ isOpen: false, user: null })}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 variant="danger"
//                 onClick={confirmDelete}
//               >
//                 Delete User
//               </Button>
//             </div>
//           </div>
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default UserList;