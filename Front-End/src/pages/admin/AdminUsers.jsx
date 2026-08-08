import React, { useState, useEffect } from 'react';
import { Table, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { FaEdit, FaTrash, FaToggleOn, FaToggleOff } from 'react-icons/fa';
import api from '../../services/api';

const AdminUsers = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data.data || []);
    } catch (err) {
      setError('خطا در بارگذاری کاربران');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleActive = async (id, currentStatus) => {
    try {
      await api.put(`/admin/users/${id}`, {
        action: currentStatus ? 'deactivate' : 'activate',
      });
      fetchUsers();
    } catch (err) {
      alert('خطا در تغییر وضعیت کاربر');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('آیا از حذف این کاربر مطمئن هستید؟')) {
      try {
        await api.put(`/admin/users/${id}`, { action: 'delete' });
        fetchUsers();
      } catch (err) {
        alert('خطا در حذف کاربر');
      }
    }
  };

  if (loading) return <div className="text-center"><Spinner animation="border" variant="primary" /></div>;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div>
      <h3 className="mb-4">{t('admin.manageUsers') || 'مدیریت کاربران'}</h3>
      <Table striped hover responsive className="mt-3">
        <thead>
          <tr>
            <th>{t('common.name') || 'نام'}</th>
            <th>{t('auth.email') || 'ایمیل'}</th>
            <th>{t('common.role') || 'نقش'}</th>
            <th>{t('common.status') || 'وضعیت'}</th>
            <th>{t('common.projects') || 'پروژه‌ها'}</th>
            <th>{t('common.actions') || 'عملیات'}</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>
                <div className="d-flex align-items-center gap-2">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} width="30" height="30" className="rounded-circle" />
                  ) : (
                    <span className="bg-secondary rounded-circle d-inline-block" style={{ width: 30, height: 30 }} />
                  )}
                  <span>{user.name}</span>
                </div>
              </td>
              <td>{user.email}</td>
              <td>
                <Badge bg={user.role === 'admin' ? 'danger' : user.role === 'moderator' ? 'warning' : 'secondary'}>
                  {user.role}
                </Badge>
              </td>
              <td>
                <Badge bg={user.isActive ? 'success' : 'danger'}>
                  {user.isActive ? (t('common.active') || 'فعال') : (t('common.inactive') || 'غیرفعال')}
                </Badge>
              </td>
              <td>{user.projectsCount || 0}</td>
              <td>
                <Button
                  size="sm"
                  variant={user.isActive ? 'warning' : 'success'}
                  className="me-1"
                  onClick={() => handleToggleActive(user._id, user.isActive)}
                  disabled={user.role === 'admin'}
                >
                  {user.isActive ? <FaToggleOff /> : <FaToggleOn />}
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(user._id)}
                  disabled={user.role === 'admin'}
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default AdminUsers;